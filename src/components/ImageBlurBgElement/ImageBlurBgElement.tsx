import Image from "next/image"
import style from "./ImageBlurBgElement.module.css"

interface ImageBlurBgElementProps{
    url: string
    tailoredStyle?: React.CSSProperties
}

export default function ImageBlurBgElement({url, tailoredStyle}: ImageBlurBgElementProps){
    return(
        <div 
            className={style.image}
            style={{
                '--background-image': `url("${url}")`,
                ...tailoredStyle,
            } as React.CSSProperties}
        >
            <Image 
                src={url}
                alt="Image with blurred background"
                fill
            />
        </div>
    )
}