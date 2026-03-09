export default class DescriptionPreferences{
    description: string

    static createEmpty(): DescriptionPreferences{
        return{
            description: ""
        } as DescriptionPreferences
    }
}

export class DescriptionPreferencesError{
    description: boolean

    static createEmpty(): DescriptionPreferencesError{
        return{
            description: false
        } as DescriptionPreferencesError
    }
}