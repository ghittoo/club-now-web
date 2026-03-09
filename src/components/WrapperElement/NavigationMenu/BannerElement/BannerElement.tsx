"use client"

import Image from "next/image"
import style from "./BannerElement.module.css"
import { URLs } from "@/utils/global"

interface BannerElementProps{
    message: string
}

export default function BannerElement({message}: BannerElementProps){
    return(
        <div className={style.banner} >
            <Image 
                src={`${URLs.assets}/Icons/info-white.svg`}
                width={16}
                height={16}
                alt={message}
            />
            <p>{message}</p>
        </div>
    )
}