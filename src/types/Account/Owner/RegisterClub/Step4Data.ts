import PriceCardData, { PriceCardError } from "../PriceCardData"

export default class Step4Data{
    prices: PriceCardData[]

    static createEmpty(): Step4Data{
        return{
            prices: [ 
                PriceCardData.createEmpty() 
            ]
        } as Step4Data
    }
}

export class Step4Error{
    prices: PriceCardError[]

    static createEmpty(): Step4Error{
        return{
            prices: [ 
                PriceCardError.createEmpty() 
            ]
        } as Step4Error
    }
}