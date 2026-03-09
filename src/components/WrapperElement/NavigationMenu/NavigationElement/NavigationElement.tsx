import Image from "next/image"
import style from "./NavigationElement.module.css"
import { Link } from "@/i18n/navigation"
import { URLs } from "@/utils/global"

interface NavigationElementProps{
    path: string, 
    icon: string, 
    text: string, 
    locale?: string,
    tailoredStyle?: React.CSSProperties
}

export default function NavigationElement({path, icon, text, locale, tailoredStyle}: NavigationElementProps){
    return(
        <Link href={path} locale={locale}>
            <div className={style.element} style={tailoredStyle}>
                <Image
                    src={icon}
                    width={16}
                    height={16}
                    alt={`Navigate to ${text}`}
                />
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