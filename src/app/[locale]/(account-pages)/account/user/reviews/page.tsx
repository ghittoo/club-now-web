"use client"

import style from "./page.module.css"
import { useEffect, useRef, useState } from "react"
import Heading from "@/components/Heading/Heading"
import { useInView } from "react-intersection-observer"
import { requestedRatingsAndReviewsPerFetch, URLs } from "@/utils/global"
import InformationElement from "@/components/WrapperElement/NavigationMenu/InformationElement/InfomrationElement"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import ManageReviewElement from "@/components/WrapperElement/NavigationMenu/ReviewElement/ManageReviewElement/ManageReviewElement"
import SkeletonGroupManageReviewElement from "@/components/WrapperElement/NavigationMenu/ReviewElement/ManageReviewElement/SkeletonGroupManageReviewElement/SkeletonManageReviewElement"
import RatingsAndReviewsData from "@/types/Account/User/RatingsAndReviewsData"
import RatingAndReviewPopup, { RatingAndReviewPopupProps } from "@/components/tailored/club-page-components/RatingAndReviewPopup/RatingAndReviewPopup"
import { RatingAndReviewData } from "@/types/RatingAndReview"
import { useErrorBanner } from "@/components/AppProviders/providers/ErrorBannerProvider"
import { getToken } from "@/utils/actions_authentication"

// const api_postGetRatingsAndReviews = `${URLs.backend}/api/Club/Reviews`
// const api_deleteRatingOrReview = `${URLs.backend}/api/Account/DeleteReview`

async function postGetReviews(favorites: RatingsAndReviewsData[]): Promise<RatingsAndReviewsData[]> {
    // const token = await getToken()
    // const loadedReviews = favorites.map(ratingOrReview => ratingOrReview.clubId)

    // const response = await fetch(api_postGetRatingsAndReviews, {
    //     method: 'POST',
    //     headers: {
    //         'Content-Type': 'application/json',
    //         'Authorization': token
    //     },
    //     body: JSON.stringify(loadedReviews)
    // })

    const response = await fetch(`${URLs.frontend}/Mock/User/reviews.json`, {
        method: 'GET',
        headers: {
            'Accept': 'application/json',
        }
    })

    if (response.status === 204) {
        return null

    } else if (response.ok) {
        return await response.json() as RatingsAndReviewsData[]

    } else {
        throw new Error(`Fetch error: ${response.status}, ${response.statusText}`)

    }
}

async function deleteReview(clubId: string): Promise<void> {
    // const token = await getToken()

    // const response = await fetch(api_deleteRatingOrReview, {
    //     method: 'DELETE',
    //     headers: {
    //         'Content-Type': 'application/json',
    //         'Authorization': token
    //     },
    //     body: JSON.stringify(clubId)
    // })

    // if (response.ok) {
    //     return

    // } else {
    //     throw new Error(`Fetch error: ${response.status}, ${response.statusText}`)
    // }

    await new Promise((resolve) => setTimeout(resolve, 500))
}

export default function Page() {
    const [reviews, setReviews] = useState<RatingsAndReviewsData[]>([])
    const [isPopupOpen, setIsPopupOpen] = useState<RatingAndReviewPopupProps | null>(null)
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const { setErrorBannerMessage } = useErrorBanner()
    const lock = useRef<boolean>(false)
    const [isObserverving, setIsObserverving] = useState<boolean>(true)
    const [ref, inView, entry] = useInView({
        skip: !isObserverving
    })

    useEffect(() => {
        document.title = "Ratings and reviews"
    }, [])

    useEffect(() => {
        if (!lock.current && inView === true) {
            lock.current = true
            setIsLoading(true);

            (async () => {
                const response = await postGetReviews(reviews)

                if (response) {
                    setReviews(reviews => [...reviews, ...response])
                    setIsObserverving(false)
                }
                if (response === null || response.length < requestedRatingsAndReviewsPerFetch)
                    setIsObserverving(false)

                setIsLoading(false)
                lock.current = false
            })()
        }
    }, [inView])

    function openPopup(clubId: string, ratingAndReview: RatingAndReviewData) {
        setIsPopupOpen({
            clubId: clubId,
            handleClosePopup: closePopup,
            preloadedData: ratingAndReview,
        })
    }

    function closePopup() {
        setIsPopupOpen(null)
    }

    async function handleDeleteClick(clubId: string): Promise<void> {
        try {
            await deleteReview(clubId)

            setReviews(reviews =>
                reviews.filter(ratingOrReview => ratingOrReview.clubId !== clubId)
            )

        } catch (error) {
            setErrorBannerMessage(error.errorBanner)
        }
    }

    return (
        <>
            <Heading title="Reviews" path="/account/user" />
            <div className={style.reviews}>
                {(reviews.length === 0 && !isObserverving)
                    ? <NavigationMenu>
                        <InformationElement
                            content={
                                <>
                                    <span className={style.emphasis}>No reviews left for any club.</span>
                                    <br />
                                    <br />
                                    To leave a rating or a review open a club, scroll down to the rating section and tap the 'Leave a review' button.
                                </>
                            }
                        />
                    </NavigationMenu>
                    : <>
                        {
                            reviews.map((ratingOrReview) =>
                                <ManageReviewElement
                                    key={ratingOrReview.clubId}
                                    image={ratingOrReview.image}
                                    name={ratingOrReview.name}
                                    rating={ratingOrReview.rating}
                                    date={ratingOrReview.date}
                                    review={ratingOrReview.review}
                                    openPopup={() => openPopup(
                                        ratingOrReview.clubId,
                                        {
                                            rating: ratingOrReview.rating,
                                            review: (ratingOrReview.review === null)
                                                ? ""
                                                : ratingOrReview.review,
                                        } as RatingAndReviewData
                                    )}
                                    deleteRatingOrReview={() => handleDeleteClick(ratingOrReview.clubId)}
                                />
                            )
                        }
                        {isLoading &&
                            <SkeletonGroupManageReviewElement />
                        }
                    </>
                }
                {(!isLoading && isObserverving) &&
                    <div className={style.observer} ref={ref} />
                }
            </div>
            {isPopupOpen &&
                <RatingAndReviewPopup
                    clubId={isPopupOpen.clubId}
                    handleClosePopup={isPopupOpen.handleClosePopup}
                    preloadedData={isPopupOpen.preloadedData}
                />
            }
        </>
    )
}