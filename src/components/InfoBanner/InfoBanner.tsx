"use client"

import Image from "next/image"
import style from "./InfoBanner.module.css"
import { useInfoBanner } from "../AppProviders/providers/InfoBannerProvider"
import { useEffect } from "react"
import { URLs } from "@/utils/global"

/**
 * Tramite lo useEffect e setTimeout, ogni volta che l'info banner contiene un messaggio di 
 * informativo diverso da null dopo 5 secondi viene automaticamente rimosso dallo schermo.
 * 
 * Se l'utente clicca il banner in un punto qualsiasi (anche non sul'icona X) il banner viene rimosso
 */
export default function InfoBanner(){
    const {infoBannerMessage, setInfoBannerMessage} = useInfoBanner()
    
    useEffect(() => {
        if(infoBannerMessage){
            setTimeout(() => {
                setInfoBannerMessage(null)

            }, 5000)
        }

    }, [infoBannerMessage])
    
    function handleClick(): void {
        setInfoBannerMessage(null)
    }

    return(
        <>
            { infoBannerMessage &&
                <div className={style.wrapper}>
                    <div 
                        className={style.infoBanner}
                        onClick={handleClick}
                    >
                        <Image 
                            src={`${URLs.assets}/Icons/close-white.svg`}
                            width={16}
                            height={16}
                            alt={infoBannerMessage}
                        />
                        <p>{infoBannerMessage}</p>
                    </div>
                </div>
            }
        </>
    )
}