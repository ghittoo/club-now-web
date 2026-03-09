"use client"

import { useEffect, useState, useTransition } from "react"
import { URLs } from "@/utils/global"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import ReviewElement from "@/components/WrapperElement/NavigationMenu/ReviewElement/ReviewElement"
import WrapperElement from "@/components/WrapperElement/WrapperElement"
import ReviewData from "@/types/Club/ReviewData"
import { MoreReviewsData } from "@/types/Club/ClubData"
import RatingAndReviewPopup from "../RatingAndReviewPopup/RatingAndReviewPopup"
import AccountStatus from "@/types/Account/Status/AccountStatus"
import { useRouter } from "@/i18n/navigation"
import { getAccountStatus } from "@/utils/getAccountStatus"
import ManageReviewElement from "@/components/WrapperElement/NavigationMenu/ReviewElement/ManageReviewElement/ManageReviewElement"
import { useErrorBanner } from "@/components/AppProviders/providers/ErrorBannerProvider"
import { getToken } from "@/utils/actions_authentication"
import ActionElement from "@/components/WrapperElement/NavigationMenu/ActionElement/ActionElement"
import { useTranslations } from "next-intl"

// const api_loadMoreReviews = `${URLs.backend}/api/Club/MoreReviews`
// const api_deleteRatingOrReview = `${URLs.backend}/api/Account/DeleteReview`

async function fetchMoreReviews(clubId: string, displayedReviews: ReviewData[], userReview: ReviewData): Promise<MoreReviewsData> {
    const loadedReviews = displayedReviews.map(review => review.reviewId);
    (userReview !== null) && loadedReviews.push(userReview.reviewId);

    try {
        // const response = await fetch(api_loadMoreReviews, {
        //     method: 'POST',
        //     headers: { 
        //         'Content-Type': 'application/json'
        //     },
        //     body: JSON.stringify({
        //         "clubId": clubId,
        //         "loadedReviews": loadedReviews
        //     })
        // })

        const response = await fetch(`${URLs.frontend}/Mock/Club/${clubId}/moreReviews.json`, {
            method: 'GET',
            headers: {
                'Accept': 'application/json'
            }
        })

        if (response.ok) {
            return await response.json() as MoreReviewsData

        } else {
            throw new Error(`${response.status}, ${response.statusText}`)
        }

    } catch (error) {
        throw error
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

    // if (response.ok){
    //     return

    // } else {
    //     throw new Error(`Fetch error: ${response.status}, ${response.statusText}`)
    // }

    await new Promise((resolve) => setTimeout(resolve, 500))
}

interface ReviewsProps {
    reviews: ReviewData[],
    hasMoreReviewsToLoad: boolean,
    clubId: string,
    userReview: ReviewData
}

export default function Reviews({ reviews, hasMoreReviewsToLoad, clubId, userReview }: ReviewsProps) {
    const [displayedReviews, setDisplayedReviews] = useState<ReviewData[]>(reviews)
    const [hasMoreReviews, setHasMoreReviews] = useState<boolean>(hasMoreReviewsToLoad)
    const [hasUserReview, setHasUserReview] = useState<boolean>(userReview ? true : false)
    const [isPopupOpen, setIsPopupOpen] = useState<boolean>(false)
    const [status, setStatus] = useState<AccountStatus | null>(null)
    const { setErrorBannerMessage } = useErrorBanner()
    const router = useRouter()
    const t = useTranslations("clubPage.review")

    useEffect(() => {
        (async () => {
            try {
                const status = await getAccountStatus()
                setStatus(status)

            } catch {
                setStatus(null)
            }
        })()

    }, [])

    function handleClickOpenPopup() {
        // if (status?.role === 0){
        setIsPopupOpen(true)

        // } else {
        //     router.push("/account/login")
        // }
    }

    async function loadMoreReviews(): Promise<void> {
        const data = await fetchMoreReviews(clubId, displayedReviews, userReview)

        setDisplayedReviews(displayedReviews => [...displayedReviews, ...data.reviews])
        setHasMoreReviews(data.hasMoreReviewsToLoad)
    }

    async function handleDeleteClick(clubId: string): Promise<void> {
        try {
            await deleteReview(clubId)
            setHasUserReview(false)

        } catch (error) {
            setErrorBannerMessage(error.errorBanner)
        }
    }

    return (
        <WrapperElement>
            {hasUserReview &&
                <ManageReviewElement
                    key={clubId}
                    image={userReview.image}
                    name={userReview.name}
                    rating={userReview.rating}
                    date={userReview.date}
                    review={userReview.review}
                    openPopup={handleClickOpenPopup}
                    deleteRatingOrReview={() => handleDeleteClick(clubId)}
                />
            }
            {displayedReviews.map((review, idx) =>
                <ReviewElement
                    key={idx}
                    image={review.image}
                    name={review.name}
                    rating={review.rating}
                    date={review.date}
                    review={review.review}
                    tailoredStyle={{ backgroundColor: "var(--background-secondary)" }}
                />
            )
            }
            {hasMoreReviews &&
                <NavigationMenu>
                    <ActionElement
                        handleClick={loadMoreReviews}
                        icon={`${URLs.assets}/Icons/show-more-blue.svg`}
                        text={t("moreReviews")}
                        tailoredStyle={{
                            color: "var(--blue)",
                            backgroundColor: "var(--background-secondary)",
                            fontWeight: "normal",
                        }}
                    />
                </NavigationMenu>
            }
            {(status?.role !== 1 && !hasUserReview) &&
                //Se è un owner il bottone per lasciare le recensioni non viene mostrato
                //Se lo user non ha ancora lasciato nessuna recensione per il club il bottone viene mostrato
                <NavigationMenu>
                    <ActionElement
                        handleClick={handleClickOpenPopup}
                        icon={`${URLs.assets}/Icons/review-blue.svg`}
                        text={t("leaveReview")}
                        tailoredStyle={{
                            color: "var(--blue)",
                            backgroundColor: "var(--background-secondary)",
                            fontWeight: "normal",
                        }}
                    />
                </NavigationMenu>
            }
            {isPopupOpen &&
                <RatingAndReviewPopup
                    clubId={clubId}
                    handleClosePopup={() => setIsPopupOpen(false)}
                    preloadedData={userReview}
                />
            }
        </WrapperElement>
    )
}