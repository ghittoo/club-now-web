export default class TemporaryClosurePreferences{
    closeTemporarily: boolean
    start: string
    end: string
    message: string

    static createEmpty(): TemporaryClosurePreferences{
        return{
            closeTemporarily: false,
            start: new Date().toISOString().split('T')[0],
            end: new Date().toISOString().split('T')[0],
            message: ""
        } as TemporaryClosurePreferences
    }
}

export class TemporaryClosurePreferencesError{
    closeTemporarily: boolean
    start: boolean
    end: boolean
    message: boolean

    static createEmpty(): TemporaryClosurePreferencesError{
        return{
            closeTemporarily: false,
            start: false,
            end: false,
            message: false
        } as TemporaryClosurePreferencesError
    }
}