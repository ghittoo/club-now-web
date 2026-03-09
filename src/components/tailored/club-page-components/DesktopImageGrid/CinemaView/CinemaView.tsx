import Image from "next/image"
import style from "./CinemaView.module.css"
import { useEffect, useState } from "react"
import { URLs } from "@/utils/global"

export default function CinemaView({images, hideCinemaView}: {images: string[], hideCinemaView: Function}){
    const [displayedImage, setDisplayedImage] = useState<number>(0)

    useEffect(() => {
        document.body.style.overflow = "hidden"

        return(() => {
            document.body.style.overflow = "visible"
        })

    }, [])
    
    function nextImage(): void {
        if(displayedImage < images.length - 1)
            setDisplayedImage(displayedImage => displayedImage + 1)
        else
            setDisplayedImage(0)
    }

    function previousImage(): void {
        if(displayedImage !== 0)
            setDisplayedImage(displayedImage => displayedImage - 1)
        else
            setDisplayedImage(images.length - 1)
    }

    return(
        <div className={style.cinema_view}>
            <div className={style.heading}>
                <Image 
                    src={`${URLs.assets}/Icons/back-arrow-white.svg`}
                    onClick={(event) => {
                        event.stopPropagation()
                        hideCinemaView()
                    }}
                    height={20}
                    width={20}
                    alt="Close cinema view"
                />
                <p>
                    {`${displayedImage + 1} / ${images.length}`}
                </p>
            </div>

            <div className={style.main_section}>
                <div 
                    className={style.previous}
                    onClick={previousImage}
                >
                    <Image 
                        src={`${URLs.assets}/Icons/cinema-view-arrow-back-black.svg`}
                        width={24}
                        height={24}
                        alt="Previous image"
                    />
                </div>

                <div className={style.displayed_image}>
                    <Image 
                        src={images[displayedImage]}
                        alt="Club image"
                        fill
                    />
                </div>

                <div 
                    className={style.next}
                    onClick={nextImage}
                >
                    <Image 
                        src={`${URLs.assets}/Icons/cinema-view-arrow-forward-black.svg`}
                        width={24}
                        height={24}
                        alt="Next image"
                    />
                </div>
            </div>

            <div className={style.bottom_section}>

            </div>
        </div>
    )
}