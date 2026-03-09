"use client"

import { URLs } from "@/utils/global"
import { useEffect, useState } from "react"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import WrapperElement from "@/components/WrapperElement/WrapperElement"
import NavigationElement from "@/components/WrapperElement/NavigationMenu/NavigationElement/NavigationElement"
import IconButtonElement from "@/components/WrapperElement/NavigationMenu/Input/ButtonElement/IconButtonElement/IconButtonElement"
import { useRouter } from "@/i18n/navigation"
import { getToken } from "@/utils/actions_authentication"
import SharePopup from "../SharePopup/SharePopup"
import MapsData from "@/types/Club/MapsData"
import { useTranslations } from "next-intl"

// const api_toggleFavorites = `${URLs.backend}/api/Account/ModifyFavorite`

async function updateFavorites(clubId: string): Promise<void> {
    // try {
    //     const token = await getToken()

    //     const response = await fetch(api_toggleFavorites, {
    //         method: 'POST',
    //         headers: { 
    //             'Content-Type': 'application/json',
    //             'credentials': 'include',
    //             'Authorization': token
    //         },
    //         body: JSON.stringify(clubId)
    //     })

    //     if (response.ok) {
    //         return

    //     } else {
    //         throw new Error(`${response.status}, ${response.statusText}`)

    //     }

    // } catch (error) {
    //     throw error

    // }
    return new Promise<void>((resolve) => resolve())
}

interface QuickActionsProps {
    maps: MapsData,
    favorite: boolean,
    clubId: string,
}

export default function QuickActions({ maps, favorite, clubId }: QuickActionsProps) {
    const [mapsLink, setMapsLink] = useState<string>("")
    const [isFavorite, setIsFavorite] = useState<boolean | null>(favorite)
    const [isSharePopupOpen, setSharePopup] = useState<boolean>(false)
    const router = useRouter()
    const t = useTranslations("clubPage.maps")

    //L'uso di useEffect permette di fare andare il componente sul browser del client e 
    // di capire che dispositivo ha in modo da scegliere il link adeguato
    useEffect(() => {
        setMapsLink(getMapsLink())
    }, [])

    function getMapsLink(): string {
        const lat = maps.latitude
        const lon = maps.longitude
        const aMapsUrl = maps.appleMapsUrl
        const gMapsUrl = maps.googleMapsUrl
        const userAgent = navigator.userAgent

        if (/android/i.test(userAgent)) {
            // Android device
            return gMapsUrl

        } else if (/iPad|iPhone|iPod/.test(userAgent)) {
            // iOS device
            if (aMapsUrl !== "")
                return aMapsUrl
            else if (gMapsUrl !== "")
                return gMapsUrl
            else
                return `http://maps.apple.com/?q=${lat},${lon}`

        } else {
            // Default to Google Maps
            return gMapsUrl
        }
    }

    /**
     * Effettua l'aggiornamento di isFavorite in modo ottimistico per rendere il cambio dell'icona 
     * dei like istantaneo
     */
    async function handleClickFavorite(): Promise<void> {
        // Se isFavorite è null significa che l'utente non ha fatto il login
        if (isFavorite === null)
            router.push("/account/login")

        try {
            setIsFavorite(isFavorite => !isFavorite)
            await updateFavorites(clubId)

        } catch (exception) {
            console.log("errore")
        }
    }

    function openPopup(): void {
        setSharePopup(true)
    }

    function closePopup(): void {
        setSharePopup(false)
    }

    function handleClickShare(): void {
        if (navigator.share) {
            const currentUrl = window.location.href

            const shareData = {
                title: 'Club-now',
                text: `Check out this club in ${currentUrl}`,
                url: currentUrl
            }

            navigator.share(shareData)
                .then(() => console.log('Contenuto condiviso con successo'))
                .catch(() => console.log('Condivisione interrotta'))

        } else {
            openPopup()
        }
    }

    return (
        <>
            <WrapperElement
                tailoredStyle={{ gridTemplateColumns: "1fr auto auto" }}
            >
                <NavigationMenu>
                    <NavigationElement
                        path={mapsLink}
                        icon={`${URLs.assets}/Icons/position-white.svg`}
                        text={t('button')}
                        tailoredStyle={{ backgroundColor: "var(--background-secondary)" }}
                    />
                </NavigationMenu>
                <IconButtonElement
                    icon={(isFavorite)
                        ? `${URLs.assets}/Icons/remove-favorite-white.svg`
                        : `${URLs.assets}/Icons/add-favorite-white.svg`
                    }
                    handleClick={handleClickFavorite}
                    tailoredStyle={{ backgroundColor: "var(--background-secondary)" }}
                />
                <IconButtonElement
                    icon={`${URLs.assets}/Icons/share-white.svg`}
                    handleClick={handleClickShare}
                    tailoredStyle={{ backgroundColor: "var(--background-secondary)" }}
                />
            </WrapperElement>
            {isSharePopupOpen &&
                <SharePopup
                    closePopup={closePopup}
                />
            }
        </>
    )
}