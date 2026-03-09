import { SeasonData, SeasonError } from "@/types/Club/OpeningsData"
import MapsData, { MapsError } from "../Preferences/MapsData"
import HoursData from "../Preferences/HoursData"

export default class Step2Data{
    hours: HoursData[]
    season: SeasonData
    services: string[]
    maps: MapsData

    static createEmpty(): Step2Data{
        return{
            hours: HoursData.createEmpty(),
            season: SeasonData.createEmpty(),
            services: [],
            maps: MapsData.createEmpty()
        } as Step2Data
    }
}

export class Step2Error{
    hours: boolean
    season: SeasonError
    services: boolean
    maps: MapsError

    static createEmpty(): Step2Error{
        return{
            hours: false,
            season: SeasonError.createEmpty(),
            services: false,
            maps: MapsError.createEmpty()
        } as Step2Error
    }
}