import MapsData, { MapsError } from "../Owner/Preferences/MapsData"

export default class AddClubData{
    image: string | File
    name: string
    country: string
    city: string
    area: string //opzionale
    street: string
    streetNumber: string
    maps: MapsData
    description: string

    static createEmpty(): AddClubData{
        return {
            image: "",
            name: "",
            country: "",
            city: "",
            area: "", //opzionale
            street: "",
            streetNumber: "",
            maps: MapsData.createEmpty(),
            description: "",
        } as AddClubData
    }
}

export class AddClubError{
    name: boolean
    country: boolean
    city: boolean
    street: boolean
    streetNumber: boolean
    maps: MapsError
    description: boolean

    static createEmpty(): AddClubError{
        return {
            name: false,
            country: false,
            city: false,
            street: false,
            streetNumber: false,
            maps: MapsError.createEmpty(),
            description: false,
        } as AddClubError
    }
}