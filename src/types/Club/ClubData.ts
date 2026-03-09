import PriceData from "../Price/PriceData"
import AddressData from "./AddressData"
import OpeningsData from "./OpeningsData"
import RatingData from "./RatingData"
import ReviewData from "./ReviewData"
import ServiceData from "./ServiceData"
import MapsData from "./MapsData"
import EventData from "../Event/EventData"

export default class ClubData {
    clubId: string
    name: string
    images: string[]
    address: AddressData
    prices: PriceData[]
    maps: MapsData
    featuredEvent: EventData | null
    openings: OpeningsData
    musicGenres: string[]
    dressCode: string
    services: ServiceData[]
    description: string
    ratings: RatingData
    reviews: ReviewData[]
    userReview: ReviewData | null
    hasMoreReviewsToLoad: boolean
    isFavorite: boolean
}

export class MoreReviewsData {
    reviews: ReviewData[]
    hasMoreReviewsToLoad: boolean
}