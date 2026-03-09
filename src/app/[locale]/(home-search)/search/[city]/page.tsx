import style from "./page.module.css"
import { notFound } from 'next/navigation'
import sanitizeString from '@/utils/sanitizer'
import { URLs } from '@/utils/global'
import ClubCardData from '@/types/ClubCardData'
import SearchQueryData from '@/types/SearchQueryData'
import CsrGuidedSearch from '@/components/tailored/search-page-components/CsrGuidedSearch/CsrGuidedSearch'
import GuidedSearchRecap from "@/components/tailored/search-page-components/GuidedSearchRecap/GuidedSearchRecap"
import { GuidedSearch } from "@/utils/guidedSearch"
import NoSearchResults from "@/components/NoSearchResults/NoSearchResults"
import { getTranslations } from "next-intl/server"

// const api_postGetClubs = `${URLs.backend}/api/Club/HomeClubs/Search`

async function postGetClubs(searchQuery: SearchQueryData): Promise<ClubCardData[]> {
    try {
        // const response = await fetch(api_postGetClubs, {
        //     method: 'POST',
        //     headers: { 
        //         'Accept': 'application/json',
        //         'Content-Type': 'application/json'
        //     },
        //     body: JSON.stringify({
        //         "searchQuery": searchQuery,
        //         "loadedClubs": []
        //     })
        // })

        /**
         * Simulates the real api call
         */
        const response = await fetch(`${URLs.frontend}/Mock/Home-search/data.json`, {
            method: 'GET',
            headers: {
                'Accept': 'application/json',
            }
        })

        if (response.status === 204) { // Non ci sono club per questa città
            return null

        } else if (response.ok) {
            return await response.json() as ClubCardData[]

        } else {
            throw new Error(`${response.status}, ${response.statusText}`)
        }

    } catch (error) {
        throw error
    }
}

export async function generateMetadata({ params }) {
    const readyParams = await params
    const city = sanitizeString(readyParams.city)
    if (city === "") {
        notFound()
    }

    const t = await getTranslations("searchPage.page")

    return {
        title: t("titleCity", { place: city })
    }
}

export default async function Page({ params }) {
    const readyParams = await params
    const city = sanitizeString(readyParams.city)
    if (city === "") {
        notFound()
    }

    const searchQuery: SearchQueryData = {
        city: city,
        country: "",
        name: "",
        date: "",
    }

    const response = await postGetClubs(searchQuery)

    return (
        <main className={style.main}>
            <div className={`${style.searchRecap} ${style.wide}`}>
                <GuidedSearchRecap city={GuidedSearch[searchQuery.city]} />
            </div>
            {(response === null)
                ? <div className={style.wide}>
                    <NoSearchResults />
                </div>
                : <CsrGuidedSearch
                    searchQuery={searchQuery}
                    loadedClubs={response}
                />
            }
        </main>
    )
}