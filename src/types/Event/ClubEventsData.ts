import RatingData from "../Club/RatingData"
import EventData from "./EventData"

export default class ClubEventsData {
    clubId: string
    name: string
    countryIsoCode: string
    city: string
    street: string
    streetNumber: string
    ratings: RatingData
    events: EventData[]
}