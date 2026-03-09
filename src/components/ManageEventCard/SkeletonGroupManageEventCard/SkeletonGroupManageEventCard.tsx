import SkeletonManageEventCard from "../SkeletonManageEventCard/SkeletonManageEventCard"

/**
 * Placeholder che compaiono durante lo scroll quando viene eseguito il fetch, una volta
 * scaricati i dati e mostrati a schermo i placeholder vengono rimossi
 */
export default function SkeletonGroupManageEventCard(){
    return(
        <>
            <SkeletonManageEventCard />
            <SkeletonManageEventCard />
            <SkeletonManageEventCard />
            <SkeletonManageEventCard />
            <SkeletonManageEventCard />
            <SkeletonManageEventCard />
            <SkeletonManageEventCard />
            <SkeletonManageEventCard />
            <SkeletonManageEventCard />
            <SkeletonManageEventCard />
        </>
    )
}