export default class PriceData{
    accessType: string
    currencySymbol: string
    pricePerPerson: number
    womenDiscountPrice: number | null
    minParticipants: number
    maxParticipants: number
    additionalInfo: string
}