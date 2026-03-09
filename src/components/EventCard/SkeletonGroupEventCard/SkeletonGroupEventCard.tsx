import SkeletonEventCard from "../SkeletonEventCard/SkeletonEventCard"

/**
 * Placeholder che compaiono durante lo scroll quando viene eseguito il fetch, una volta
 * scaricati i dati e mostrati a schermo i placeholder vengono rimossi
 */
export default function SkeletonGroupEventCard(){
    return(
        <>
            <SkeletonEventCard />
            <SkeletonEventCard />
            <SkeletonEventCard />
            <SkeletonEventCard />
            <SkeletonEventCard />
            <SkeletonEventCard />
            <SkeletonEventCard />
            <SkeletonEventCard />
            <SkeletonEventCard />
            <SkeletonEventCard />
        </>
    )
}