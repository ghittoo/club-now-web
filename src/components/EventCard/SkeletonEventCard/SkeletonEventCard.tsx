import Image from "next/image"
import style from "./SkeletonEventCard.module.css"
import { URLs } from "@/utils/global"

export default function SkeletonEventCard(){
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
                <h2 className={style.skeleton}></h2>
                <p className={`${style.date} ${style.skeleton}`}></p>
                <div className={`${style.button} ${style.skeleton}`}>
                    <p></p>
                </div>
            </div>
        </div>
    )
}