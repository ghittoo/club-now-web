export default class Step1Data{
    name: string
    country: string
    city: string
    area: string //opzionale
    street: string
    streetNumber: string
    musicGenres: string[]
    dressCode: string
    description: string

    static createEmpty(): Step1Data{
        return{
            name: "",
            country: "",
            city: "",
            area: "",
            street: "",
            streetNumber: "",
            musicGenres: [],
            dressCode: "",
            description: ""
        } as Step1Data
    }
}

export class Step1Error{
    name: boolean
    country: boolean
    city: boolean
    area: boolean //opzionale
    street: boolean
    streetNumber: boolean
    musicGenres: boolean
    dressCode: boolean
    description: boolean

    static createEmpty(): Step1Error{
        return{
            name: false,
            country: false,
            city: false,
            area: false, //opzionale
            street: false,
            streetNumber: false,
            musicGenres: false,
            dressCode: false,
            description: false
        } as Step1Error
    }
}