import PriceData from "./PriceData"

export default interface ClubPricesData {
    image: string
    clubName: string
    city: string
    country: string
    rating: number
    prices: PriceData[]
}