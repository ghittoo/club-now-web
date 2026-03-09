"use client"

import style from "./GhostMobileMapsBar.module.css"
import TextButtonElement from "@/components/WrapperElement/NavigationMenu/Input/ButtonElement/TextButtonElement/TextButtonElement"
import { Link } from "@/i18n/navigation"
import MapsData from "@/types/Club/MapsData"
import { useTranslations } from "next-intl"
import { useEffect, useState } from "react"

interface GhostMobileMapsBarProps{
    mapsData: MapsData
}

export default function GhostMobileMapsBar({mapsData}: GhostMobileMapsBarProps){
    const [mapsLink, setMapsLink] = useState<string>("")
    const t = useTranslations("clubPage.maps")

    //L'uso di useEffect permette di fare andare il componente sul browser del client e 
    // di capire che dispositivo ha in modo da scegliere il link adeguato
    useEffect(() => {
        setMapsLink(getMapsLink())
    }, [])
    
    function getMapsLink(): string{
        const lat = mapsData.latitude
        const lon = mapsData.longitude
        const aMapsUrl = mapsData.appleMapsUrl
        const gMapsUrl = mapsData.googleMapsUrl
        const userAgent = navigator.userAgent
        
        if (/android/i.test(userAgent)) {
            // Android device
            return gMapsUrl
    
        } else if (/iPad|iPhone|iPod/.test(userAgent)) {
            // iOS device
            if(aMapsUrl !== "")
                return aMapsUrl
            else if(gMapsUrl !== "") 
                return gMapsUrl
            else
                return `http://maps.apple.com/?q=${lat},${lon}`

        } else {
            // Default to Google Maps
            return gMapsUrl
        }
    }

    return(
        <div className={style.prices}>
            <p>{t("title")}</p>
            <Link href={mapsLink}>
                <TextButtonElement
                    text={t("button")}
                    handleClick={() => {}}
                    tailoredStyle={{
                        borderRadius: "var(--button-radius2)",
                        backgroundColor: "var(--blue)",
                    }}
                />
            </Link>
        </div>
    )
}