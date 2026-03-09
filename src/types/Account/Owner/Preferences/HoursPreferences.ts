import HoursData from "./HoursData"

export default class HoursPreferences{
    hours: HoursData[]

    static createEmpty(): HoursPreferences{
        return{
            hours: HoursData.createEmpty()
        } as HoursPreferences
    }
}

export class HoursPreferencesError{
    hours: boolean

    static createEmpty(): HoursPreferencesError{
        return{
            hours: false
        } as HoursPreferencesError
    }
}