export default class OpeningSeasonPreferences{
    seasonId: number
    opening: string
    closure: string

    static createEmpty(): OpeningSeasonPreferences{
        return{
            seasonId: 0,
            opening: new Date().toISOString().split('T')[0],
            closure: new Date().toISOString().split('T')[0]
        } as OpeningSeasonPreferences
    }
}

export class OpeningSeasonPreferencesError{
    seasonId: boolean
    opening: boolean
    closure: boolean

    static createEmpty(): OpeningSeasonPreferencesError{
        return{
            seasonId: false,
            opening: false,
            closure: false
        } as OpeningSeasonPreferencesError
    }
}