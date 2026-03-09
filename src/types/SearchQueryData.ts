export default class SearchQueryData{
    city: string
    country: string
    name: string
    date: string
    [key: string]: string

    static createEmpty(): SearchQueryData{
        return{
            city: "",
            country: "",
            name: "",
            date: ""
        } as SearchQueryData
    }
}