export default class MapsData{
    appleMapsUrl: string
    googleMapsUrl: string //opzionale

    static createEmpty(): MapsData{
        return{
            appleMapsUrl: "",
            googleMapsUrl: "",
        } as MapsData
    }
}

export class MapsError{
    appleMapsUrl: boolean
    googleMapsUrl: boolean //opzionale

    static createEmpty(): MapsError{
        return{
            appleMapsUrl: false,
            googleMapsUrl: false,
        } as MapsError
    }
}