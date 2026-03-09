import style from "./page.module.css"
import { cache } from "react"
import EventCard from "@/components/EventCard/EventCard"
import CsrEvents from "@/components/tailored/events-page-components/CsrEvents"
import sanitizeString from "@/utils/sanitizer"
import { notFound } from "next/navigation"
import { URLs } from "@/utils/global"
import ClubEventsData from "@/types/Event/ClubEventsData"
import EventData from "@/types/Event/EventData"

// const api_postGetEvents = `${URLs.backend}/api/Club/MoreEvents`

const getEvents = cache(async (clubId: string) => {
    // const response = await fetch(api_postGetEvents, {
    //     method: 'POST',
    //     headers: { 
    //         'Content-Type': 'application/json'
    //     },
    //     body: JSON.stringify({
    //         "clubId": clubId,
    //         "loadedEvents": [] //rappresenta i loadedEvents, ovviamente alla prima chiamata corrispondono all'array vuoto 
    //     })
    // })

    const response = await fetch(`${URLs.frontend}/Mock/Event/data.json`, {
        method: 'GET',
        headers: { 
            'Accept': 'application/json'
        }
    })

    if(response.status === 204) {
        throw new Error("No content to load")

    } else if(response.status === 404){
        notFound()

    } else if(response.ok){
        return await response.json() as ClubEventsData

    } else {
        throw new Error(`${response.status}, ${response.statusText}`)

    }
})

export async function generateMetadata({ params }){
    const readyParams = await params
    const clubId = sanitizeString(readyParams.id)
    if(clubId === ""){
        notFound()
    }

    const events = await getEvents(clubId)

    const title = `${events.name}: Events`
    const description = `Check out all the events at ${events.name} in ${events.city} and enjoy the night with your friends.`
    const url = `${URLs.frontend}`
    const path = `/events/${clubId}`
    const siteName = "Club-Now"

    return{
        title: title,
        description: description,
        openGraph: {
            title: title,
            description: description,
            url: url + path,
            siteName: siteName,
            images: [
                {
                    url: `${URLs.assets}/Logo/full-logo.jpg`,
                    width: 700,
                    height: 350
                }
            ],
            type: "website"
        },
    }
}

async function StructuredData({data}: {data: ClubEventsData}){
    if (data.events.length === 0)
        return

    const structuredData = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        "itemListElement": []
    }

    data.events.forEach((event: EventData, idx: number) => {
        const eventUrl = `${URLs.frontend}/prices/${data.clubId}/${event.eventId}`

        const eventStructuredData = {
            "@type": "ListItem",
            "position": idx + 1,
            "item": {
                "@context": "https://schema.org",
                "@type": "Event",
                "name": event.name,
                "image": event.image,
                "startDate": event.date,
                "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
                "url": eventUrl,
                "location": {
                    "@type": "Place",
                    "name": data.name,
                    "address": {
                        "@type": "PostalAddress",
                        "streetAddress": `${data.street} ${data.streetNumber}`,
                        "addressLocality": data.city,
                        "addressCountry": data.countryIsoCode
                    }
                },
                "organizer": {
                    "@type": "Organization",
                    "name": data.name,
                    "url": `${URLs.frontend}/club/${data.clubId}`
                },
                "aggregateRating": null
            }
        }

        //aggiunta di aggregate rating solo se c'è almento una recensione
        const ratingsSum = data.ratings.totalRatings.reduce((acc: number, curr: number) => acc + curr, 0)
        if (ratingsSum > 0) {
            eventStructuredData.item.aggregateRating = {
                "@type": "AggregateRating",
                "ratingValue": data.ratings.averageRating,
                "reviewCount": ratingsSum
            }
        }

        structuredData.itemListElement.push(eventStructuredData)
    })

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={
                {__html: JSON.stringify(structuredData)}
            }
        />
    )
}

export default async function Events({ params }){
    const readyParams = await params
    const clubId = sanitizeString(readyParams.id)
    if(clubId === ""){
        notFound()
    }
    
    const response = await getEvents(clubId)

    return (
        <>
            <StructuredData data={response} />
            { (response.events.length > 0) 
                ?   <div className={style.event_list}>
                        {
                            response.events.map((event: EventData) => 
                                <EventCard key={event.eventId} clubId={clubId} event={event} />
                            )
                        }
                        <CsrEvents 
                            preloadedEvents={response.events}
                            // api={api_postGetEvents}
                            api={`${URLs.frontend}/Mock/Event/data.json`}
                            clubId={clubId}
                        />
                    </div>
                :   <p className={style.empty}>No events currently scheduled. Once the club adds an event, you will be able to see it here.</p>
            }
        </>
    )
}