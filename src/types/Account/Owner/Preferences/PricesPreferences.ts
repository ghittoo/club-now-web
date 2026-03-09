import PriceCardData, { PriceCardError } from "../PriceCardData"

export default class PricesPreferences{
    prices: PriceCardData[]

    static createEmpty(): PricesPreferences{
        return{
            prices: [ 
                PriceCardData.createEmpty() 
            ]
        } as PricesPreferences
    }
}

export class PricesPreferencesError{
    prices: PriceCardError[]

    static createEmpty(): PricesPreferencesError{
        return{
            prices: [ 
                PriceCardError.createEmpty() 
            ]
        } as PricesPreferencesError
    }
}