export default class DressCodePreferences{
    dressCode: string

    static createEmpty(): DressCodePreferences{
        return{
            dressCode: ""
        } as DressCodePreferences
    }
}

export class DressCodePreferencesError{
    dressCode: boolean

    static createEmpty(): DressCodePreferencesError{
        return{
            dressCode: false
        } as DressCodePreferencesError
    }
}