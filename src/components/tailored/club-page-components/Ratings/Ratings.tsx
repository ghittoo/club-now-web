"use client"

import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import style from "./Ratings.module.css"
import WrapperElement from "@/components/WrapperElement/WrapperElement"
import InformationElement from "@/components/WrapperElement/NavigationMenu/InformationElement/InfomrationElement"
import ProgressBarElement from "@/components/WrapperElement/NavigationMenu/ProgressBarElement/ProgressBarElement"
import RatingData from "@/types/Club/RatingData"
import DividerElement from "@/components/WrapperElement/NavigationMenu/DividerElement/DividerElement"
import { useTranslations } from "next-intl"

interface RatingsProps{
    ratings: RatingData
}

export default function Ratings({ratings}: RatingsProps){
    const t = useTranslations("clubPage.review")

    function getCumulativeRatings(ratings: number[]): number {
        return ratings.reduce((acc: number, valore: number) => acc + valore, 0)
    }
    
    const cumulativeRatings = getCumulativeRatings(ratings.totalRatings)

    return(
        <div className={style.container}>
            <WrapperElement>
                <NavigationMenu 
                    title={t("title")}
                    tailoredStyle={{backgroundColor: "var(--background-secondary)"}}
                >
                    <InformationElement
                        content={t.rich('summary', {
                            count: cumulativeRatings,
                            nReviews: cumulativeRatings,
                            averageRating: ratings.averageRating,
                            emphasis: (chunks) => <span className={style.emphasis}>{chunks}</span>
                        })}
                        tailoredStyle={{backgroundColor: "var(--background-secondary)"}}
                    />
                    <DividerElement />
                    <div className={style.ratingsStats}>
                        {
                            /**
                             * Uso .reverse() sull'array e 5 - idx perchè l'array è ordinato a partire dalle recensioni nella posizione 
                             * 0 che equivalgono alle recensioni con una stella, ma io voglio mostrare le valutazioni a partire da quelle 
                             * con 5 stelle quindi inverto l'array.
                             */
                            ratings.totalRatings.map((_, idx) => 
                                <ProgressBarElement
                                    key={5 - idx}
                                    tag={
                                        <>
                                            <span className={style.clear}>{"★".repeat(idx)}</span>
                                            <span>{"★".repeat(5 - idx)}</span>
                                        </>
                                    } 
                                    progress={
                                        (cumulativeRatings !== 0) //se non c'è nessuna valutazione mette la progess bar a zero
                                            ? (100 * ratings.totalRatings[5 - 1 - idx]) / cumulativeRatings 
                                            : 0
                                    }
                                    tailoredStyle={{backgroundColor: "var(--background-secondary)"}}
                                />
                            )
                        }
                    </div>
                </NavigationMenu>
            </WrapperElement>
        </div>
    )
}