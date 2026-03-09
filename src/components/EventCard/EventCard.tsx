"use client"

import ImageBlurBgElement from "@/components/ImageBlurBgElement/ImageBlurBgElement"
import style from "./EventCard.module.css"
import NavigationMenu from "../WrapperElement/NavigationMenu/NavigationMenu"
import EventData from "@/types/Event/EventData"
import DateComponent from "@/utils/Formatter/DateFormatter/DateComponent"
import TextNavigationElement from "../WrapperElement/NavigationMenu/NavigationElement/TextNavigationElement/TextNavigationElement"

export default function EventCard({event, clubId}: {event: EventData, clubId: string}){
    const eventPath = `/prices/${clubId}/${event.eventId}`

    return(
        <div className={style.card}>
            <ImageBlurBgElement url={event.image} />
            <div className={style.infos}>
                <h2 className={style.title}>{event.name}</h2>
                <p><DateComponent date={event.date}/></p>
                <NavigationMenu>
                    <TextNavigationElement 
                        path={eventPath}
                        text={"More info"}
                        tailoredStyle={{backgroundColor: "var(--background-secondary"}}
                    />
                </NavigationMenu>
            </div>
        </div>
    )
}