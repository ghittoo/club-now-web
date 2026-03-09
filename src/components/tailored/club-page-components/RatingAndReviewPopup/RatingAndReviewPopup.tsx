"use client"

import Popup from "@/components/Popup/Popup"
import MainButtonElement from "@/components/WrapperElement/NavigationMenu/Input/ButtonElement/MainButtonElement/MainButtonElement"
import { useState } from "react"
import { URLs } from "@/utils/global"
import InputTextAreaElement from "@/components/WrapperElement/NavigationMenu/Input/InputTextAreaElement/InputTextAreaElement"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import InputRatingElement from "@/components/WrapperElement/NavigationMenu/Input/InputRatingElement/InputRatingElement"
import { useErrorBanner } from "@/components/AppProviders/providers/ErrorBannerProvider"
import { getToken } from "@/utils/actions_authentication"
import { RatingAndReviewData, RatingAndReviewError } from "@/types/RatingAndReview"
import { useRouter } from "@/i18n/navigation"

const api_postReview = `${URLs.backend}/api/Account/AddReview`

async function postSendReview({rating, review}: RatingAndReviewData, clubId: string): Promise<void> {
    try {
        const token = await getToken()

        const response = await fetch(api_postReview, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': token
            }, 
            body: JSON.stringify({
                "clubId": clubId,
                "rating": rating,
                "review": (review.trim() !== "") ? review.trim() : null,
            })
        })

        if (response.ok){
            return
    
        } else {
            throw {errorBanner: `${await response.text()}`}
        }

    } catch (error) {
        throw error
    }
}

export interface RatingAndReviewPopupProps{
    clubId: string,
    handleClosePopup: React.MouseEventHandler,
    preloadedData?: RatingAndReviewData,
}

export default function RatingAndReviewPopup({clubId, handleClosePopup, preloadedData}: RatingAndReviewPopupProps){
    const [fields, setFields] = useState<RatingAndReviewData>(preloadedData ?? RatingAndReviewData.createEmpty())
    const [errors, setErrors] = useState<RatingAndReviewError>(RatingAndReviewError.createEmpty())
    const {setErrorBannerMessage} = useErrorBanner()
    const [isPending, setIsPending] = useState<boolean>(false)
    const router = useRouter()

    function handleChange(e){
        setFields({
            ...fields,
            [e.target.name]: e.target.value
        })

        if(e.target.name === "rating"){
            setErrors(errors => ({
                ...errors, 
                [e.target.name]: false
            }))
        }
    }

    async function handleSubmit(): Promise<void> {
        try{
            let fieldErrors = {...errors}

            if (fields.rating === null){
                throw{
                    errors: {...fieldErrors, rating: true}, 
                    errorBanner: "You must rate the club"
                }

            } else if (fields.rating < 1 || fields.rating > 5){
                throw{
                    errors: {...fieldErrors, rating: true}, 
                    errorBanner: "Invalid rating"
                }
            }

            await postSendReview(fields, clubId)

        } catch(error){
            setErrors(error.errors ?? RatingAndReviewError.createEmpty())
            setErrorBannerMessage(error.errorBanner)
        }
    }

    return(
        <Popup 
            title="Write a review"
            closePopup={handleClosePopup}
        >
            <NavigationMenu title="Rating">
                <InputRatingElement 
                    handleChange={handleChange}
                    name="rating"
                    value={fields.rating}
                    error={errors.rating}
                />
            </NavigationMenu>

            <NavigationMenu title="Review">
                <InputTextAreaElement 
                    name="review"
                    placeholder="Optional"
                    handleChange={handleChange}
                    value={fields.review}
                />
            </NavigationMenu>

            <MainButtonElement
                text="Submit"
                icon={`${URLs.assets}/Icons/done-black.svg`}
                handleClick={async () => {
                    setIsPending(true)
                    await handleSubmit()
                    setIsPending(false)
                    
                    handleClosePopup(null)
                    window.location.reload()
                }}
                pending={isPending}
            />
        </Popup>
    )
}