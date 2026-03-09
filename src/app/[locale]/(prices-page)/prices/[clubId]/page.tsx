import sanitizeString from "@/utils/sanitizer"
import style from "./page.module.css"
import { cache } from "react"
import PriceCard from "@/components/tailored/prices-page-components/PriceCard/PriceCard"
import { notFound } from "next/navigation"
import { URLs } from "@/utils/global"
import CheckoutBar from "@/components/tailored/prices-page-components/CheckoutBar/CheckoutBar"
import PriceData from "@/types/Price/PriceData"
import ClubPricesData from "@/types/Price/ClubPricesData"
import ClubRecap from "@/components/tailored/prices-page-components/ClubRecap/ClubRecap"

// const api_fetchClubPrices = `${URLs.backend}/api/Club/ClubPricePage`

const fetchData = cache(async (clubId: string) => {
    // const response = await fetch(`${api_fetchClubPrices}?clubId=${clubId}`, {
    //     method: 'GET',
    //     headers: {
    //         'Accept': 'application/json',
    //     }
    // })

    const response = await fetch(`${URLs.frontend}/Mock/Club/${clubId}/prices.json`, {
        method: 'GET',
        headers: {
            'Accept': 'application/json',
        }
    })

    if (response.status === 404) {
        notFound()

    } else if (response.ok) {
        return await response.json() as ClubPricesData

    } else {
        throw new Error(`${response.status}, ${response.statusText}`)

    }
})

export async function generateMetadata({ params }) {
    const readyParams = await params
    const clubId = sanitizeString(readyParams.clubId)

    const response = await fetchData(clubId)

    const title = `${response.clubName}, ${response.city}: Prices`
    const description = "Take a look at the club's prices, choose the best one, and take your nights out to the next level with club-now."
    const url = `${URLs.frontend}/prices/${clubId}`
    const siteName = "Club-Now"

    return {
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

export default async function Page({ params }) {
    const readyParams = await params
    const clubId = sanitizeString(readyParams.clubId)
    if (clubId === "") {
        notFound()
    }
    const response = await fetchData(clubId)

    return (
        <>
            <div className={style.main_container}>
                <ClubRecap
                    image={response.image}
                    clubName={response.clubName}
                    city={response.city}
                    country={response.country}
                    rating={response.rating}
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