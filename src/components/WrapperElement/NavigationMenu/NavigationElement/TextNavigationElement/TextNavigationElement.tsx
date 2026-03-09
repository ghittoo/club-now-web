import Image from "next/image"
import style from "./TextNavigationElement.module.css"
import { URLs } from "@/utils/global"
import { Link } from "@/i18n/navigation"

interface TextNavigationElementProps{
    path: string, 
    text: string, 
    tailoredStyle?: React.CSSProperties
}

export default function TextNavigationElement({path, text, tailoredStyle}: TextNavigationElementProps){
    return(
        <Link href={path}>
            <div className={style.element} style={tailoredStyle}>
                <p className={style.text}>{text}</p>
                <Image
                    src={`${URLs.assets}/Icons/forward-arrow-white.svg`}
                    width={14}
                    height={14}
                    alt={`Go to ${text}`}
                />
            </div>
        </Link>
    )
}