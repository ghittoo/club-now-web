"use client"

import { useRef, useState } from "react"
import style from "./MobileImageGrid.module.css"
import Image from "next/image"

interface MobileImageGridProps{
    images: string[]
}

export default function MobileImageGrid({images}: MobileImageGridProps){
    const [currentImage, setCurrentImage] = useState<Number>(1)
    const imagesContainerRef = useRef(null)

    function handleScroll(): void {
        const container = imagesContainerRef.current

        if (container) {
            const scrollLeft = container.scrollLeft
            const imageWidth = container.scrollWidth / images.length
            const newCurrentImage = Math.floor(scrollLeft / imageWidth) + 1
            
            // Aggiorna lo stato solo quando l'immagine è stata completamente scrollata
            if (newCurrentImage !== currentImage) {
                setCurrentImage(newCurrentImage)
            }
        }

    }

    return(
        <div className={style.mobile_image_grid}>
            <div 
                className={style.images}
                ref={imagesContainerRef}
                onScroll={handleScroll}
            >
                {
                    images.map((image, idx)=> (
                        <div key={idx}>
                            <Image 
                                src={image} 
                                alt={`Club image ${idx + 1}`}
                                fill
                            />
                        </div>
                    ))
                }
            </div>
            <div className={style.counter}>
                <p>{`${currentImage} / ${images.length}`}</p>
            </div>
        </div>
    )
}