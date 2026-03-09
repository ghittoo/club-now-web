import Image from "next/image"
import style from "./ClubNavigationElement.module.css"
import { finalRegistrationStep, URLs } from "@/utils/global"
import { MouseEventHandler } from "react"
import { Link } from "@/i18n/navigation"

interface ClubNavigationElementProps{
    path: string
    name: string
    image: string
    registrationStep: number
    isVerified: boolean
    action: MouseEventHandler
}

export default function ClubNavigationElement({path, name, image, registrationStep, isVerified, action}: ClubNavigationElementProps){
    return(
        <Link href={path}>
            <div className={style.element} onClick={action}>
                <div className={style.picture}>
                    <Image
                        src={image}
                        alt={`Picture of ${name}`}
                        fill
                    />
                </div>
                <div className={style.text}>
                    <p className={style.name}>{name}</p>
                    { (registrationStep < finalRegistrationStep) && 
                        <p className={style.registration}>Complete registration</p>
                    }
                    { (registrationStep === finalRegistrationStep && isVerified == false) && 
                        <p className={style.verification}>Club under review, once approved it will be visible on Club-Now</p>
                    }
                </div>
                <Image
                    src={`${URLs.assets}/Icons/forward-arrow-white.svg`}
                    width={14}
                    height={14}
                    alt={`Go to ${name}`}
                />
            </div>
        </Link>
    )
}