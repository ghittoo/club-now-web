import SkeletonFavoriteCard from "../SkeletonFavoriteCard/SkeletonFavoriteCard"

/**
 * Placeholder che compaiono durante lo scroll quando viene eseguito il fetch, una volta
 * scaricati i dati e mostrati a schermo i placeholder vengono rimossi
 */
export default function SkeletonGroupFavoriteCard(){
    return(
        <>
            <SkeletonFavoriteCard />
            <SkeletonFavoriteCard />
            <SkeletonFavoriteCard />
            <SkeletonFavoriteCard />
            <SkeletonFavoriteCard />
            <SkeletonFavoriteCard />
            <SkeletonFavoriteCard />
            <SkeletonFavoriteCard />
            <SkeletonFavoriteCard />
            <SkeletonFavoriteCard />
        </>
    )
}