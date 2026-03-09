"use client"

import style from "./page.module.css"
import { useEffect, useRef, useState } from "react"
import Heading from "@/components/Heading/Heading"
import { getToken } from "@/utils/actions_authentication"
import FavoriteCard from "@/components/FavoriteCard/FavoriteCard"
import { useInView } from "react-intersection-observer"
import { requestedFavoriteCardPerFetch, URLs } from "@/utils/global"
import SkeletonGroupFavoriteCard from "@/components/FavoriteCard/SkeletonGroupFavoriteCard/SkeletonGroupFavoriteCard"
import InformationElement from "@/components/WrapperElement/NavigationMenu/InformationElement/InfomrationElement"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import FavoriteData from "@/types/Account/User/FavoriteData"

// const api_postGetFavorites = `${URLs.backend}/api/Club/Favorites`
// const api_deleteFavorite = `${URLs.backend}/api/Account/DeleteFavorite`

async function postGetFavorites(favorites: FavoriteData[]): Promise<FavoriteData[]> {
    // const token = await getToken()
    // const loadedFavorites = favorites.map(favorite => favorite.clubId)

    // const response = await fetch(api_postGetFavorites, {
    //     method: 'POST',
    //     headers: { 
    //         'Content-Type': 'application/json',
    //         'Authorization': token
    //     }, 
    //     body: JSON.stringify(loadedFavorites)
    // })

    const response = await fetch(`${URLs.frontend}/Mock/User/favorites.json`, {
        method: 'GET',
        headers: {
            'Accept': 'application/json',
        }
    })

    if (response.status === 204) {
        return null

    } else if (response.ok) {
        return await response.json() as FavoriteData[]

    } else {
        throw new Error(`Fetch error: ${response.status}, ${response.statusText}`)
    }
}

async function deleteFavorite(clubId: string): Promise<void> {
    // const token = await getToken()

    // const response = await fetch(api_deleteFavorite, {
    //     method: 'DELETE',
    //     headers: {
    //         'Content-Type': 'application/json',
    //         'Authorization': token
    //     },
    //     body: JSON.stringify(clubId)
    // })

    // if (response.ok) {
    //     return

    // } else {
    //     throw new Error(`Fetch error: ${response.status}, ${response.statusText}`)
    // }

    await new Promise((resolve) => setTimeout(resolve, 500))
}

export default function Page() {
    const [favorites, setFavorites] = useState<FavoriteData[]>([])
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const lock = useRef<boolean>(false)
    const [isObserverving, setIsObserverving] = useState<boolean>(true)
    const [ref, inView, entry] = useInView({
        skip: !isObserverving
    })

    useEffect(() => {
        document.title = "Favorites"
    }, [])

    useEffect(() => {
        if (!lock.current && inView === true) {
            lock.current = true
            setIsLoading(true);

            (async () => {
                const response = await postGetFavorites(favorites)

                if (response)
                    setFavorites(favorites => [...favorites, ...response])

                if (response === null || response.length < requestedFavoriteCardPerFetch)
                    setIsObserverving(false)

                setIsLoading(false)
                lock.current = false
            })()
        }
    }, [inView])

    async function handleDeleteClick(clubId: string): Promise<void> {
        await deleteFavorite(clubId)
        setFavorites(favorites => favorites.filter(favorite => favorite.clubId !== clubId))
    }

    return (
        <>
            <Heading title="Favorites" path="/account/user" />
            <div className={style.favorites}>
                {(favorites.length === 0 && !isObserverving)
                    ? <NavigationMenu>
                        <InformationElement
                            content={
                                <>
                                    <span className={style.emphasis}>No clubs added to favorites</span>
                                    <br />
                                    <br />
                                    To add a club to favorites, tap the heart button when viewing the club page
                                </>
                            }
                        />
                    </NavigationMenu>
                    : <>
                        {
                            favorites.map(item =>
                                <FavoriteCard
                                    key={item.clubId}
                                    {...item}
                                    handleClick={() => handleDeleteClick(item.clubId)}
                                />
                            )
                        }
                        {isLoading &&
                            <SkeletonGroupFavoriteCard />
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