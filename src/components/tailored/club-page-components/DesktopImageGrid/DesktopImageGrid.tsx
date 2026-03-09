"use client"

import { useState } from "react"
import style from "./DesktopImageGrid.module.css"
import Image from "next/image"
import CinemaView from "./CinemaView/CinemaView"
import { URLs } from "@/utils/global"

interface DesktopImageGridProps{
    images: string[]
}

export default function DesktopImageGrid({images}: DesktopImageGridProps){
    const [displayCinemaView, setDisplayCinemaView] = useState<boolean>(false)

    function showCinemaView(): void {
        setDisplayCinemaView(true)
    }

    function hideCinemaView(): void {
        setDisplayCinemaView(false)
    }

    return(
        <>
            <div 
                className={style.desktop_image_grid}
                onClick={() => showCinemaView()}
            >
                <div className={style.first_image}>
                    <Image 
                        src={images[0]}
                        alt="Club image 1"
                        fill
                    />
                </div>
                <div className={style.second_image}>
                    <Image 
                        src={images[1]}
                        alt="Club image 2"
                        fill
                    />
                </div>
                <div className={style.third_image}>
                    <Image 
                        src={images[2]}
                        alt="Club image 3"                    
                        fill
                    />
                </div>
                <div className={style.fourth_image}>
                    <Image 
                        src={images[3]}
                        alt="Club image 4"
                        fill
                    />
                </div>
                <div className={style.fifth_image}>
                    <Image 
                        src={`${URLs.assets}/Icons/show-more-white.svg`}
                        width={50}
                        height={50}
                        alt="Show more images"
                    />
                </div>
            </div>
            { displayCinemaView &&
                <CinemaView images={images} hideCinemaView={hideCinemaView} />
            }
        </>
    )
}