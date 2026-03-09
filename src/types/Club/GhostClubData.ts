import AddressData from "./AddressData"
import MapsData from "./MapsData"
import RatingData from "./RatingData"
import ReviewData from "./ReviewData"

export default class GhostClubData{
    clubId: string 
    name: string 
    images: string[] | null
    address: AddressData 
    maps: MapsData 
    description: string 
    ratings: RatingData 
    reviews: ReviewData[] 
    userReview: ReviewData | null 
    hasMoreReviewsToLoad: boolean 
    isFavorite: boolean 
}

export class MoreReviewsData{
    reviews: ReviewData[]
    hasMoreReviewsToLoad: boolean
}