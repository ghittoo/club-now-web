"use client"

import { useEffect } from "react"
import style from "./Popup.module.css"
import Image from "next/image"
import { URLs } from "@/utils/global"

interface PopupProps{
    children: React.ReactNode, 
    title: string, 
    closePopup: React.MouseEventHandler
}

export default function Popup({children, title, closePopup}: PopupProps){
    useEffect(() => {
        document.body.classList.add("overlay")
        document.body.style.overflow = "hidden"

        return (() => {
            document.body.classList.remove("overlay")
            document.body.style.overflow = "visible"
        })

    }, [])

    return(
        <div 
            className={style.overlay}
            onClick={closePopup}
        >
            <div 
                className={style.popup}
                onClick={e => e.stopPropagation()}
            >
                <div className={style.heading}>
                    <Image 
                        src={`${URLs.assets}/Icons/back-arrow-white.svg`}
                        onClick={closePopup}
                        width={20}
                        height={20}
                        alt={`Close ${name} popup`}
                    />
                    <h2>{title}</h2>
                </div>
                <div className={style.content}>
                    {children}
                </div>
            </div>
        </div>
    )
}