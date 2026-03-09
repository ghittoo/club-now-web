import Image from 'next/image'
import style from './SkeletonClubCard.module.css'
import { URLs } from '@/utils/global'

export default function SkeletonClubCard(){
    return(
        <div className={`${style.club_card} ${style.placeholder}`}>
            <div className={`${style.image} ${style.skeleton}`}>
                <Image
                    src={`${URLs.assets}/Placeholders/generic-transparent-placeholder.png`}
                    alt="Loading clubs"
                    fill
                />
            </div>
            <div className={style.description}>
                <p className={`${style.name} ${style.skeleton}`}></p>
                <p className={`${style.city} ${style.skeleton}`}></p>
                <p className={`${style.from} ${style.skeleton}`}></p>
            </div>
            <div className={style.rating}>
                <p className={style.skeleton}></p>
            </div>
        </div>
    )
}
