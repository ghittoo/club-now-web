"use client"

import style from "./GhostDekstopMapsBar.module.css"
import { Link } from "@/i18n/navigation"
import ButtonElement from "@/components/WrapperElement/NavigationMenu/Input/ButtonElement/ButtonElement"
import { URLs } from "@/utils/global"
import MapsData from "@/types/Club/MapsData"
import { useEffect, useState } from "react"
import { useTranslations } from "next-intl"

interface GhostDekstopMapsBarProps{
    mapsData: MapsData 
}

export default function GhostDekstopMapsBar({mapsData}: GhostDekstopMapsBarProps){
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
            <Link href={mapsLink} target="_blank">
                <ButtonElement
                    text={t("button")}
                    icon={`${URLs.assets}/Icons/position-white.svg`}
                    handleClick={() => {}}
                    tailoredStyle={{
                        backgroundColor: "var(--blue)",
                    }}
                />
            </Link>
        </div>
    )
}