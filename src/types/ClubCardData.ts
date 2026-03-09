import AddressData from "./Club/AddressData"

/**
 * price: can be null for ghost clubs only
 * currencySymbol: can be null for ghost clubs only
 * image: can be null for ghost clubs only
 */
export default class ClubCardData{
    clubId: string
    name: string
    address: AddressData
    rating: string
    price: number | null
    currencySymbol: string | null
    image: string | null 
}