"use client"

import style from "./FeaturedEvent.module.css"
import { Link } from "@/i18n/navigation"
import ImageBlurBgElement from "@/components/ImageBlurBgElement/ImageBlurBgElement"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import SecodaryInformationElement from "@/components/WrapperElement/NavigationMenu/Input/SecodaryInformationElement/SecodaryInformationElement"
import NavigationElement from "@/components/WrapperElement/NavigationMenu/NavigationElement/NavigationElement"
import WrapperElement from "@/components/WrapperElement/WrapperElement"
import DateComponent from "@/utils/Formatter/DateFormatter/DateComponent"
import EventData from "@/types/Event/EventData"
import { URLs } from "@/utils/global"

interface FeaturedEventProps{
    featuredEvent: EventData, 
    clubId: string
}

export default function FeaturedEvent({featuredEvent, clubId}: FeaturedEventProps){
    if(featuredEvent === null){
        return(
            <NavigationMenu title={"Events"}>
                <div className={style.eventBanner}>
                    <ImageBlurBgElement url={`${URLs.assets}/Placeholders/event-placeholder.jpg`} />
                    <SecodaryInformationElement 
                        title="Stillness"
                        description="There are no events scheduled"
                        tailoredStyle={{backgroundColor: "var(--background-secondary)"}}
                    />
                </div>
            </NavigationMenu>
        )
    }

    return(
        <WrapperElement>
            <NavigationMenu title={"Events"}>
                <Link 
                    href={`/prices/${clubId}/${featuredEvent.eventId}`}
                    className={style.event_prices_redirect}
                >
                    <div className={style.eventBanner}>
                        <ImageBlurBgElement url={featuredEvent.image} />
                        <SecodaryInformationElement 
                            title={featuredEvent.name}
                            description={<DateComponent date={featuredEvent.date}/>}
                            tailoredStyle={{backgroundColor: "var(--background-secondary)"}}
                        />
                    </div>
                </Link>
            </NavigationMenu>
            <NavigationMenu>
                <NavigationElement 
                    path={`/events/${clubId}`}
                    icon={`${URLs.assets}/Icons/event-white.svg`}
                    text={"View all upcoming events"}
                    tailoredStyle={{backgroundColor: "var(--background-secondary)"}}
                />
            </NavigationMenu>
        </WrapperElement>
    )
}