import sanitizeString from "@/utils/sanitizer"
import style from "../page.module.css"
import { cache } from "react"
import PriceCard from "@/components/tailored/prices-page-components/PriceCard/PriceCard"
import { notFound } from "next/navigation"
import { URLs } from "@/utils/global"
import CheckoutBar from "@/components/tailored/prices-page-components/CheckoutBar/CheckoutBar"
import EventPricesData from "@/types/Price/EventPricesData"
import PriceData from "@/types/Price/PriceData"
import EventRecap from "@/components/tailored/prices-page-components/EventRecap/EventRecap"

// const api_fetchEventPrices = `${URLs.backend}/api/Club/EventPricePage`

const fetchData = cache(async (eventId: string) => {
    // const response = await fetch(`${api_fetchEventPrices}?eventId=${eventId}`, {
    //     method: 'GET',
    //     headers: { 
    //         'Accept': 'application/json',
    //     }
    // })

    const response = await fetch(`${URLs.frontend}/Mock/Event/${eventId}/data.json`, {
        method: 'GET',
        headers: { 
            'Accept': 'application/json',
        }
    })

    if (response.status === 404) {
        notFound()

    } else if(response.ok) {
        return await response.json() as EventPricesData

    } else {
        throw new Error(`${response.status}, ${response.statusText}`)

    }
})

export async function generateMetadata({params}){
    const readyParams = await params
    const clubId = sanitizeString(readyParams.clubId)
    const eventId = sanitizeString(readyParams.eventId)

    const response = await fetchData(eventId)

    const title = `${response.name}, ${response.clubName}: Prices`
    const description = "Take a look at the club's prices, choose the best one, and take your nights out to the next level with club-now."
    const url = `${URLs.frontend}/prices/${clubId}/${eventId}`
    const siteName = "Club-Now"

    return{
        title: title,
        description: description,
        openGraph: {
            title: title,
            description: description,
            url: url,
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

export default async function Page({params}){
    const readyParams = await params
    const clubId = sanitizeString(readyParams.clubId)
    const eventId = sanitizeString(readyParams.eventId)
    if(clubId === "" || eventId === ""){
        notFound()
    }

    const response = await fetchData(eventId)
    
    return(
        <>        
            <div className={style.main_container}>
                <EventRecap 
                    image={response.image}
                    name={response.name}
                    date={response.date}
                    clubName={response.clubName}
                    city={response.city}
                    rating={response.rating}
                    description={response.description}
                />
                <div className={style.price_list}>
                    <CheckoutBar />
                    {
                        response.prices.map((item: PriceData, idx: number) => 
                            <PriceCard key={idx} {...item} />
                        )
                    }
                </div>
            </div>
        </>
    )
}