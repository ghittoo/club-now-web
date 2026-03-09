import SkeletonClubCard from "../SkeletonClubCard/SkeletonClubCard"


/**
 * Placeholder che compaiono durante lo scroll quando viene eseguito il fetch, una volta
 * scaricati i dati e mostrati a schermo i placeholder vengono rimossi
 */
export default function SkeletonGroupClubCard(){
    return(
        <>
            <SkeletonClubCard />
            <SkeletonClubCard />
            <SkeletonClubCard />
            <SkeletonClubCard />
            <SkeletonClubCard />
            <SkeletonClubCard />
            <SkeletonClubCard />
            <SkeletonClubCard />
            <SkeletonClubCard />
            <SkeletonClubCard />
        </>
    )
}