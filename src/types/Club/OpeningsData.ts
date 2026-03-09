export default class OpeningsData{
    hours: HoursData[]
    season: SeasonData
    temporaryClosure: TemporaryClosureData
    serverDate: string
}

export class HoursData{
    day: string
    opening: string
    closure: string
}

export class SeasonData{
    seasonId: number
    opening: string
    closure: string

    static createEmpty(): SeasonData{
        return{
            seasonId: 0,
            opening: new Date().toISOString().split('T')[0],
            closure: new Date().toISOString().split('T')[0],
        } as SeasonData
    }
}

export class SeasonError{
    seasonId: boolean
    opening: boolean
    closure: boolean

    static createEmpty(): SeasonError{
        return{
            seasonId: false,
            opening: false,
            closure: false
        } as SeasonError
    }
}

export class TemporaryClosureData{
    message: string
    start: string
    end: string
}