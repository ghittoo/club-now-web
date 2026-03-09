import Image from "next/image"
import style from "./SkeletonManageEventCard.module.css"
import { URLs } from "@/utils/global"

export default function SkeletonManageEventCard(){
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
                <p className={`${style.description} ${style.skeleton}`}></p>
                <div className={`${style.button}`}>
                    <p className={`${style.skeleton}`}></p>
                    <p className={`${style.skeleton}`}></p>
                </div>
            </div>
        </div>
    )
}