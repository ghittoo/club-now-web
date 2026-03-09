import Image from "next/image"
import style from "../NavigationElement.module.css"
import tayloredStyle from "./RedNavigationElement.module.css"
import { URLs } from "@/utils/global"
import { Link } from "@/i18n/navigation"

interface RedNavigationElementProps{
    path: string 
    icon: string
    text: string
}

export default function RedNavigationElement({path, icon, text}: RedNavigationElementProps){
    return(
        <Link href={path}>
            <div className={style.element}>
                <Image
                    src={icon}
                    width={16}
                    height={16}
                    alt={`Navigate to ${text}`}
                />
                <p className={`${style.text} ${tayloredStyle.red}`}>{text}</p>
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