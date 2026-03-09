import { currencies } from "@/utils/categoricalData/currencies"

export default class PriceCardData{
    entryType: string //da mandare come accessType al backend
    currencyCode: string //currency impostata di default
    pricePerPerson: string
    womenDiscount: boolean
    womenDiscountPrice: string
    minParticipants: string
    maxParticipants: string
    additionalInfo: string

    static createEmpty(): PriceCardData{
        return{
            entryType: "", //da mandare come accessType al backend
            currencyCode: `${currencies[0].id}`, //currency impostata di default
            pricePerPerson: "",
            womenDiscount: false,
            womenDiscountPrice: "",
            minParticipants: "",
            maxParticipants: "",
            additionalInfo: "",
        } as PriceCardData
    }
}

export class PriceCardError{
    entryType: boolean
    pricePerPerson: boolean
    womenDiscountPrice: boolean
    minParticipants: boolean
    maxParticipants: boolean
    additionalInfo: boolean

    static createEmpty(): PriceCardError{
        return{
            entryType: false,
            pricePerPerson: false,
            womenDiscountPrice: false,
            minParticipants: false,
            maxParticipants: false,
            additionalInfo: false,
        } as PriceCardError
    }
}