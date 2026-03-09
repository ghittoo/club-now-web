export default class AddressPreferences{
    country: string
    city: string
    area: string | null //opzionale
    street: string
    streetNumber: string

    static createEmpty(): AddressPreferences{
        return{
            country: "",
            city: "",
            area: "", //opzionale
            street: "",
            streetNumber: ""
        } as AddressPreferences
    }
}

export class AddressPreferencesError{
    country: boolean
    city: boolean
    street: boolean
    streetNumber: boolean

    static createEmpty(): AddressPreferencesError{
        return{
            country: false,
            city: false,
            street: false,
            streetNumber: false
        } as AddressPreferencesError
    }
}