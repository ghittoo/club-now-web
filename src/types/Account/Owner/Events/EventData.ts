import PriceCardData, { PriceCardError } from "../PriceCardData"

export default class EventData{
    eventId?: string
    image: string | File
    name: string
    description: string
    date: string
    prices: PriceCardData[]

    static createEmpty(): EventData{
        return{
            eventId: "",
            image: "",
            name: "",
            description: "",
            date: new Date().toISOString().split('T')[0],
            prices: []
        } as EventData
    }
}

export class EventError{
    image: boolean
    name: boolean
    description: boolean
    date: boolean
    prices: PriceCardError[]

    static createEmpty(): EventError{
        return{
            image: false,
            name: false,
            description: false,
            date: false,
            prices: []
        } as EventError
    }
}