"use client"

import InformationElement from "@/components/WrapperElement/NavigationMenu/InformationElement/InfomrationElement"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import style from "./OpeningSeason.module.css"
import { SeasonData } from "@/types/Club/OpeningsData"
import { JSX } from "react"
import DateComponent from "@/utils/Formatter/DateFormatter/DateComponent"

interface OpeningSeasonProps{
    openingSeason: SeasonData
}

export default function OpeningSeason({openingSeason}: OpeningSeasonProps){
    function getcontent(openingSeason: SeasonData): JSX.Element {
        switch(openingSeason.seasonId){
            case 0: 
                return <>Season: <span className={style.emphasis}>Summer</span><br/>From <span className={style.emphasis}><DateComponent date={openingSeason.opening}/></span> to <span className={style.emphasis}><DateComponent date={openingSeason.closure}/></span>.</>
            
            case 1: 
                return <> Season: <span className={style.emphasis}>Winter</span><br/>From <span className={style.emphasis}><DateComponent date={openingSeason.opening}/></span> to <span className={style.emphasis}><DateComponent date={openingSeason.closure}/></span>.</>
            
            case 2: 
                return <>Season: <span className={style.emphasis}>Year-round</span>.</>
        }
    }

    return(
        <NavigationMenu title={"Opening"}>
            <InformationElement 
                content={getcontent(openingSeason)}
                tailoredStyle={{backgroundColor: "var(--background-secondary)"}}
            />
        </NavigationMenu>
    )
}