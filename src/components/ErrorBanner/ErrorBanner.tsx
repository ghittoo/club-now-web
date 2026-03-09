"use client"

import Image from "next/image"
import style from "./ErrorBanner.module.css"
import { useErrorBanner } from "../AppProviders/providers/ErrorBannerProvider"
import { useEffect } from "react"
import { URLs } from "@/utils/global"

/**
 * Tramite lo useEffect e setTimeout, ogni volta che l'error banner contiene un messaggio di 
 * errore diverso da null dopo 5 secondi viene automaticamente rimosso dallo schermo.
 * 
 * Se l'utente clicca il banner in un punto qualsiasi (anche non sul'icona X) il banner viene rimosso
 */
export default function ErrorBanner(){
    const {errorBannerMessage, setErrorBannerMessage} = useErrorBanner()
    
    useEffect(() => {
        if(errorBannerMessage){
            setTimeout(() => {
                setErrorBannerMessage(null)

            }, 5000)
        }

    }, [errorBannerMessage])
    
    function handleClick(): void {
        setErrorBannerMessage(null)
    }

    return(
        <>
            { errorBannerMessage &&
                <div className={style.wrapper}>
                    <div 
                        className={style.error_banner}
                        onClick={handleClick}
                    >
                        <Image 
                            src={`${URLs.assets}/Icons/close-white.svg`}
                            width={16}
                            height={16}
                            alt={errorBannerMessage}
                        />
                        <p>{errorBannerMessage}</p>
                    </div>
                </div>
            }
        </>
    )
}