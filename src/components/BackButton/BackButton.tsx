import Image from "next/image"
import style from "./BackButton.module.css"
import { Link } from "@/i18n/navigation"
import { URLs } from "@/utils/global"

interface BackButtonProps{
    path: string
}

export default function BackButton({path}: BackButtonProps){

    return(
        <div className={style.wrapper}>
            <Link href={path} className={style.link}>
                <Image
                    className={style.back_button}
                    src={`${URLs.assets}/Icons/back-arrow-white.svg`}
                    width={20}
                    height={20}
                    alt="Previous page"
                />
            </Link>
        </div>
    )
}