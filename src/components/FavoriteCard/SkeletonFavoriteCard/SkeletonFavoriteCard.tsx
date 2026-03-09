import Image from "next/image"
import style from "./SkeletonFavoriteCard.module.css"
import { URLs } from "@/utils/global"

export default function SkeletonFavoriteCard(){
    return(
        <div>
            <div className={`${style.image} ${style.skeleton}`}>
                <Image 
                    src={`${URLs.assets}/Placeholders/generic-transparent-placeholder.png`}
                    alt="Loading events"
                    fill
                />
            </div>
            <div className={style.infos_skeleton}>
                <div className={style.heading}>
                    <div className={`${style.name} ${style.skeleton}`}></div>
                    <div className={`${style.rating} ${style.skeleton}`}></div>
                </div>
                <div className={`${style.position} ${style.skeleton}`}></div>
                <div className={`${style.button} ${style.skeleton}`}></div>
            </div>
        </div>
    )
}