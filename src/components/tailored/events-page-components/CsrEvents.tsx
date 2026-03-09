"use client"

import style from "./CsrEvents.module.css"
import { useEffect, useRef, useState } from "react"
import { useInView } from "react-intersection-observer"
import EventCard from "../../EventCard/EventCard"
import SkeletonGroupEventCard from "@/components/EventCard/SkeletonGroupEventCard/SkeletonGroupEventCard"
import EventData from "@/types/Event/EventData"
import ClubEventsData from "@/types/Event/ClubEventsData"
import { requestedEventCardPerFetch } from "@/utils/global"

async function postGetEvents(api: string, clubId: string, events: EventData[], preloadedEvents: EventData[]) {
    // const loadedEvents = [
    //     ...events.map(event => event.eventId),
    //     ...preloadedEvents.map(event => event.eventId),
    // ]

    try {
        // const response = await fetch(api, {
        //     method: 'POST',
        //     headers: { 
        //         'Accept': 'application/json',
        //         'Content-Type': 'application/json'
        //     },
        //     body: JSON.stringify({
        //         clubId: clubId,
        //         loadedEvents: loadedEvents
        //     })
        // })

        const response = await fetch(api, {
            method: 'GET',
            headers: { 
                'Accept': 'application/json',
            }
        })

        if(response.status === 204) { // No content
            return null

        } else if(response.ok){
            return await response.json() as ClubEventsData

        } else {
            throw new Error(`${response.status}, ${response.statusText}`)
    
        }

    } catch (error) {
        throw error

    }
}

export default function CsrEvents({preloadedEvents, api, clubId}){
    const [events, setEvents] = useState<EventData[]>([])
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const lock = useRef<boolean>(false)
    const [isObserverving, setIsObserverving] = useState<boolean>(true)
    const [ref, inView, entry] = useInView({
        skip: !isObserverving
    })

    useEffect(() => {
        if(!lock.current && inView === true){
            lock.current = true
            setIsLoading(true);

            (async () => {
                const response = await postGetEvents(api, clubId, events, preloadedEvents)

                if(response)
                    setEvents(events => [...events, ...response.events])

                if (response === null || response.events.length < requestedEventCardPerFetch)
                    setIsObserverving(false)

                setIsLoading(false)
                lock.current = false
            })()
        }
    }, [inView])

    return(
        <>
            { events.map((event: EventData) => 
                <EventCard key={event.eventId} clubId={clubId} event={event} />
            )}
            { isLoading && 
                <SkeletonGroupEventCard />
            }
            { (!isLoading && isObserverving) && 
                <div className={style.observer} ref={ref} />
            }
        </>
    )
}