"use client"

import style from "./page.module.css"
import { useEffect, useRef, useState } from "react"
import Heading from "@/components/Heading/Heading"
import { getToken } from "@/utils/actions_authentication"
import { useInView } from "react-intersection-observer"
import ManageEventCard from "@/components/ManageEventCard/ManageEventCard"
import SkeletonGroupManageEventCard from "@/components/ManageEventCard/SkeletonGroupManageEventCard/SkeletonGroupManageEventCard"
import { requestedManageEventCardPerFetch, URLs } from "@/utils/global"
import { useParams } from "next/navigation"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import InformationElement from "@/components/WrapperElement/NavigationMenu/InformationElement/InfomrationElement"
import EventData from "@/types/Event/EventData"
import sanitizeString from "@/utils/sanitizer"
import { useRouter } from "@/i18n/navigation"

const api_postGetEvents = `${URLs.backend}/api/Club/Events`
const api_deleteEvent = `${URLs.backend}/api/Club/DeleteEvent`

async function postGetEvents(events: EventData[], clubId: string): Promise<EventData[]> {
    // const loadedEvents = events.map(item => item.eventId)
    // const token = await getToken()

    // const response = await fetch(`${api_postGetEvents}?clubId=${clubId}`, {
    //     method: 'POST',
    //     headers: { 
    //         'Content-Type': 'application/json',
    //         'Authorization': token
    //     }, 
    //     body: JSON.stringify(loadedEvents)
    // })

    const response = await fetch(`${URLs.frontend}/Mock/Owner/Club/Events/data.json`, {
        method: 'GET',
        headers: {
            'Accept': 'application/json',
        },
    })

    if (response.status === 204) {
        return null

    } else if (response.ok) {
        return await response.json()

    } else {
        throw new Error(`Fetch error: ${response.status}, ${response.statusText}`)

    }
}

async function deleteEvent(eventId: string, clubId: string): Promise<void> {
    // const token = await getToken()

    // const response = await fetch(`${api_deleteEvent}?clubId=${clubId}`, {
    //     method: 'DELETE',
    //     headers: {
    //         'Content-Type': 'application/json',
    //         'Authorization': token
    //     },
    //     body: JSON.stringify(eventId)
    // })

    // if (response.ok) {
    //     return

    // } else {
    //     throw new Error(`Fetch error: ${response.status}, ${response.statusText}`)

    // }

    await new Promise((resolve) => setTimeout(resolve, 500))
}

export default function Page() {
    const params = useParams()
    const clubId = sanitizeString(params.clubId as string)

    const [events, setEvents] = useState<EventData[]>([])
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const lock = useRef(false)
    const [isObserverving, setIsObserverving] = useState<boolean>(true)
    const router = useRouter()
    const [ref, inView, entry] = useInView({
        skip: !isObserverving
    })

    useEffect(() => {
        document.title = "Manage events"
    }, [])

    useEffect(() => {
        if (!lock.current && inView === true) {
            lock.current = true
            setIsLoading(true);

            (async () => {
                const response = await postGetEvents(events, clubId)

                if (response)
                    setEvents(events => [...events, ...response])

                if (response === null || response.length < requestedManageEventCardPerFetch)
                    setIsObserverving(false)

                setIsLoading(false)
                lock.current = false
            })()
        }
    }, [inView])

    function handleEdit(eventId: string): void {
        router.push(`/account/owner/${clubId}/events/manage/${eventId}`)
    }

    async function handleDelete(eventId: string): Promise<void> {
        await deleteEvent(eventId, clubId)
        setEvents(events => events.filter(item => item.eventId !== eventId))
    }

    return (
        <>
            <Heading title="Manage events" path={`/account/owner/${clubId}/events`} />
            <div className={style.events}>
                {(events.length === 0 && !isObserverving)
                    ? <NavigationMenu>
                        <InformationElement
                            content={"No events scheduled, to add an event to the club you can return to the previous page and open the “add event” section. If you would like to edit a scheduled event you can do so through this page."}
                        />
                    </NavigationMenu>
                    : <>
                        {
                            events.map(item =>
                                <ManageEventCard
                                    key={item.eventId}
                                    image={item.image}
                                    name={item.name}
                                    date={item.date}
                                    handleEdit={() => handleEdit(item.eventId)}
                                    handleDelete={() => handleDelete(item.eventId)}
                                />
                            )
                        }
                        {isLoading &&
                            <SkeletonGroupManageEventCard />
                        }
                    </>
                }
                {(!isLoading && isObserverving) &&
                    <div className={style.observer} ref={ref} />
                }
            </div>
        </>
    )
}