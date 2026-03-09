"use client"

import style from './page.module.css'
import ClubCard from '@/components/ClubCard/ClubCard'
import { useEffect, useRef, useState } from 'react'
import { notFound, useSearchParams } from 'next/navigation'
import { sanitizeSearchQuery } from '@/utils/sanitizer'
import { searchQueryKeys } from '@/utils/validator'
import { requestedClubCardPerFetch, URLs } from '@/utils/global'
import SearchQuery from '@/components/tailored/search-page-components/SearchQuery/SearchQuery'
import ClubCardData from '@/types/ClubCardData'
import SearchQueryData from '@/types/SearchQueryData'
import { useInView } from 'react-intersection-observer'
import SkeletonGroupClubCard from '@/components/ClubCard/SkeletonGroupClubCard/SkeletonGroupClubCard'
import NoSearchResults from '@/components/NoSearchResults/NoSearchResults'
import { useTranslations } from 'next-intl'

// const api_postGetClubs = `${URLs.backend}/api/Club/HomeClubs/Search`

async function postGetClubs(clubs: ClubCardData[], searchQuery: SearchQueryData): Promise<ClubCardData[]> {
    // const loadedClubs = clubs.map(club => club.clubId)

    try {
        // const response = await fetch(api_postGetClubs, {
        //     method: 'POST',
        //     headers: { 
        //         'Accept': 'application/json',
        //         'Content-Type': 'application/json'
        //     },
        //     body: JSON.stringify({
        //         "searchQuery": searchQuery,
        //         "loadedClubs": loadedClubs
        //     })
        // })

        /**
         * Simulates the real api call
         */
        const response = await fetch(`${URLs.frontend}/Mock/Home-search/data.json`, {
            method: 'GET',
            headers: { 
                'Accept': 'application/json',
            },
        })

        if(response.status === 204) { // Non ci sono più club da caricare
            return null

        } else if(response.ok){
            return await response.json() as ClubCardData[]

        } else {
            throw new Error(`${response.status}, ${response.statusText}`)
        }

    } catch (error) {
        throw error
    }
}

export default function Page(){
    const [clubs, setClubs] = useState<ClubCardData[]>([])
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const lock = useRef<boolean>(false)
    const [isObserverving, setIsObserverving] = useState<boolean>(true)
    const [ref, inView, entry] = useInView({
        skip: !isObserverving
    })
    const t = useTranslations("searchPage.page")

    const params = useSearchParams()
    const readyParams: SearchQueryData = {
        city: params.get("city"),
        country: params.get("country"),
        name: params.get("name"),
        date: params.get("date")
    }

    if(Object.values(readyParams).every(val => val === "") || !Object.keys(readyParams).every(key => searchQueryKeys.has(key))){
        notFound()
    }
    const searchQuery = sanitizeSearchQuery(readyParams)

    useEffect(() => {
        const title = (() => {
            if (searchQuery.city !== ""){
                return t("titleCity", {place: searchQuery.city})

            } else if (searchQuery.country !== ""){
                return t("titleCountry", {place: searchQuery.country})

            } else {
                let values = []

                for (const key in searchQuery){
                    if (searchQuery[key] !== ""){
                        values.push(searchQuery[key])
                    }
                }

                return values.join(", ")
            }
        })()
        document.title = title
    }, [searchQuery])

    useEffect(() => {
        if(!lock.current && inView === true){
            lock.current = true
            setIsLoading(true);

            (async () => {
                const response = await postGetClubs(clubs, searchQuery)

                if(response)
                    setClubs(clubs => [...clubs, ...response])

                if (response === null || response.length < requestedClubCardPerFetch)
                    setIsObserverving(false)

                setIsLoading(false)
                lock.current = false
            })()
        }
    }, [inView])

    return (
        <main className={style.main}>
            <div className={style.wide}>
                <SearchQuery query={searchQuery} />
            </div>
            { clubs.map((item: ClubCardData) => 
                <ClubCard key={item.clubId} {...item} />
            )}
            { (isLoading) && 
                <SkeletonGroupClubCard />
            }
            { (!isLoading && clubs.length === 0) &&
                <div className={style.wide}>
                    <NoSearchResults />
                </div>
            }
            { (!isLoading && isObserverving) && 
                <div className={style.observer} ref={ref} />
            }
        </main>
    )
}