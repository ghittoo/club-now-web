import Image from "next/image"
import style from "./ClubRecapElement.module.css"

interface ClubRecapElementProps{
    name: string
    image: string
    isVerified: boolean
}

export default function ClubRecapElement({name, image, isVerified}: ClubRecapElementProps){
    return(
        <div className={style.element}>
            <div className={style.picture}>
                <Image
                    src={image}
                    alt={`Picture of ${name}`}
                    fill
                />
            </div>
            <div className={style.text}>
                <p className={style.name}>{name}</p>
                { (isVerified === false) && 
                    <p className={style.verification}>Club under review, once approved it will be visible on Club-Now</p>
                }
            </div>
        </div>
    )
}