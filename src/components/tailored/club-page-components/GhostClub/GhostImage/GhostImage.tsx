import style from "./GhostImage.module.css"
import ImageBlurBgElement from "@/components/ImageBlurBgElement/ImageBlurBgElement"

interface GhostImageProps{
    image: string
}

export default function GhostImage({image}: GhostImageProps){
    return(
        <>
            <div className={style.element}>
                <ImageBlurBgElement url={image} />
            </div>
        </>
    )
}