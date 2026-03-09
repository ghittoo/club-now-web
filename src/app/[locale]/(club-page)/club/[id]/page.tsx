import { cache } from "react"
import style from "./page.module.css"
import sanitizeString from "@/utils/sanitizer"
import { notFound } from "next/navigation"
import { getToken } from "@/utils/actions_authentication"
import { URLs } from "@/utils/global"
import ClubData from "@/types/Club/ClubData"
import GhostClub from "@/components/tailored/club-page-components/GhostClub/GhostClub"
import Club from "@/components/tailored/club-page-components/Club/Club"
import { ClubType } from "@/types/Club/ClubType"
import { getTranslations } from "next-intl/server"

// const api_fetchClubData = `${URLs.backend}/api/Club/Club`

const getClub = cache(async (clubId: string) => {
    const token = await getToken()

    const response = await fetch(`${URLs.frontend}/Mock/Club/${clubId}/data.json`, {
        method: 'GET',
        headers: { 
            'Accept': 'application/json',
        }
    })

    if (response.ok){
        return await response.json() as ClubType

    } else if (response.status === 404){
        notFound()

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

    const t = await getTranslations("clubPage.page")

    const response = await getClub(clubId)
    const club = response.club

    const title = t("title", {clubName: club.name, city: club.address.city})
    const description = club.description
    const url = `${URLs.frontend}`
    const path = `/club/${club.clubId}`
    const image = club.images?.[0] ?? `${URLs.assets}/Placeholders/interrupted-registration-placeholder.png`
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
                    url: image,
                    width: 500,
                    height: 400
                }
            ],
            type: "website"
        },
    }
}

function StructuredData({club}: {club: ClubData}){
    const url = URLs.frontend
    const path = `/club/${club.clubId}`

    const structuredData = [
        {
            "@context": "https://schema.org",
            "@type": "NightClub",
            "name": club.name,
            "description": club.description, 
            "image": club.images?.[0] ?? `${URLs.assets}/Placeholders/interrupted-registration-placeholder.png`, 
            "url": url + path,
            "address": {
                "@type": "PostalAddress",
                "@id": "#clubAddress",
                "streetAddress": `${club.address.street} ${club.address.streetNumber}`,
                "addressLocality": club.address.city,
                "addressCountry": club.address.countryIsoCode
            },
            "geo": {
                "@type": "GeoCoordinates",
                "latitude": club.maps.latitude,
                "longitude": club.maps.longitude 
            },
            "aggregateRating": null
        }, 
        {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
                {
                    "@type": "ListItem",
                    "position": 1,
                    "name": "Club",
                    "item": url + path
                }
            ]
        }
    ]

    //aggiunta di aggregate rating solo se c'è almento una recensione
    const ratingsSum = club.ratings.totalRatings.reduce((acc, curr) => acc + curr, 0)
    if (ratingsSum > 0) {
        structuredData[0].aggregateRating = 
            {
                "@type": "AggregateRating",
                "ratingValue": club.ratings.averageRating,
                "reviewCount": ratingsSum
            }
    }

    // se c'è un evento lo aggiunge ai dati strutturati
    if (club.featuredEvent !== null) {
        const eventUrl = `${URLs.frontend}/prices/${club.clubId}/${club.featuredEvent.eventId}}`

        structuredData.push({
            "@context": "https://schema.org",
            "@type": "Event",
            "name": club.featuredEvent.name,
            "image": club.featuredEvent.image,
            "startDate": club.featuredEvent.date,
            "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
            "url": eventUrl,
            "location": {
                "@type": "Place",
                "name": club.name,
                "address": {
                    "@id": "#clubAddress"
                }
            },
            "organizer": {
                "@type": "Organization",
                "name": club.name,
                "url": url + path
            }
        } as any)
    }

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={
                {__html: JSON.stringify(structuredData)}
            }
        />
    )
}

export default async function Page({ params }){
    const readyParams = await params
    const clubId = sanitizeString(readyParams.id)
    if(clubId === ""){
        notFound()
    }

    const response = await getClub(clubId)

    return (
        <>
            <StructuredData club={response.club as ClubData} />
            <main className={style.main}>
                { (response.type === 0)
                    ? <Club data={response.club} />
                    : <GhostClub data={response.club} />
                }                
            </main>
        </>
    )
}