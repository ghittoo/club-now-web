import Image from "next/image"
import style from "./TextIconElement.module.css"

interface TextIconElementProps{
    text: string, 
    icon: string, 
    tailoredStyle?: React.CSSProperties
}

export default function TextIconElement({text, icon, tailoredStyle}: TextIconElementProps){

    return(
        <div className={style.element} style={tailoredStyle}>
            <Image
                src={icon}
                width={16}
                height={16}
                alt={`Icon referred to ${text}`}
            />
            <p>{text}</p>
        </div>
    )
}