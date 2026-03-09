export default class NamePreferences{
    name: string

    static createEmpty(): NamePreferences{
        return{
            name: ""
        } as NamePreferences
    }
}

export class NamePreferencesError{
    name: boolean

    static createEmpty(): NamePreferencesError{
        return{
            name: false
        } as NamePreferencesError
    }
}