import SkeletonGroupClubCard from '@/components/ClubCard/SkeletonGroupClubCard/SkeletonGroupClubCard'
import style from './page.module.css'

export default function Loading(){
    return(
        <main className={style.main}>
            <SkeletonGroupClubCard />
        </main>
    )
}