"use client"

import style from './page.module.css'
import ClubCard from '@/components/ClubCard/ClubCard'
import { useEffect, useRef, useState } from 'react'
import { requestedClubCardPerFetch, URLs } from '@/utils/global'
import ClubCardData from '../../../types/ClubCardData'
import { useInView } from 'react-intersection-observer'
import SkeletonGroupClubCard from '@/components/ClubCard/SkeletonGroupClubCard/SkeletonGroupClubCard'

// const api_postGetClubs = `${URLs.backend}/api/Club/HomeClubs`

async function postGetClubs(clubs: ClubCardData[]): Promise<ClubCardData[]> {
    // const loadedClubs = clubs.map(club => club.clubId)

    try {
        // const response = await fetch(api_postGetClubs, {
        //     method: 'POST',
        //     headers: { 
        //         'Content-Type': 'application/json'
        //     },
        //     body: JSON.stringify(loadedClubs)
        // })

        /**
         * Simulates the real api call
         */
        const response = await fetch(`${URLs.frontend}/Mock/Home-search/data.json`, {
            method: 'GET',
            headers: { 
                'Accept': 'application/json'
            },
        })

        if (response.status === 204) { // No content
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

function StructuredData(){
    const structuredData = {
        "@context" : "https://schema.org",
        "@type" : "WebSite",
        "name" : "Club-Now",
        "alternateName" : ["ClubNow", "Club Now", "Club-Now"],
        "url" : "https://club-now.com/"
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

export default function Page(){
    const [clubs, setClubs] = useState<ClubCardData[]>([])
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
                const response = await postGetClubs(clubs)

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
        <>
            <StructuredData />
            <main className={style.main}>
                { clubs.map((item: ClubCardData) => 
                    <ClubCard key={item.clubId} {...item} />
                )}
                { isLoading && 
                    <SkeletonGroupClubCard />
                }
                { (!isLoading && isObserverving) && 
                    <div className={style.observer} ref={ref}/>
                }
            </main>
        </>
    )
}