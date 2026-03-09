import style from './page.module.css'
import SkeletonGroupEventCard from '@/components/EventCard/SkeletonGroupEventCard/SkeletonGroupEventCard'

export default async function Loading(){
    return(
        <div className={style.event_list}>
            <SkeletonGroupEventCard />
        </div>
    )
}