import style from "./page.module.css"
import SkeletonClub from "@/components/tailored/club-page-components/Club/SkeletonClub/SkeletonClub"

export default function Loading(){
    return(
        <main className={style.main}>
            <SkeletonClub />
        </main>
    )
}