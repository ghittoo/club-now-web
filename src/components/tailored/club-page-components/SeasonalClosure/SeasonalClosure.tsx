import style from "./SeasonalClosure.module.css"
import InformationElement from "@/components/WrapperElement/NavigationMenu/InformationElement/InfomrationElement"
import { SeasonData } from "@/types/Club/OpeningsData"

interface SeasonalClosureProps{
    openingSeason: SeasonData, 
    serverDate: string
}

export function isClosed(seasonData: SeasonData, serverDate: string): boolean{
    if (!seasonData.opening || !seasonData.closure){
        return false
    }

    const server = new Date(serverDate)
    const opening = new Date(seasonData.opening)
    const closure = new Date(seasonData.closure)

    if (server < opening || closure < server){
        return true

    } else {
        return false
    }
}

export default function SeasonalClosure({openingSeason, serverDate}: SeasonalClosureProps){
    if(openingSeason.seasonId === 2){
        return
        
    } else if (isClosed(openingSeason, serverDate)){
        return(
            <InformationElement
                tailoredStyle={{
                    backgroundColor: "var(--warning)"
                }}
                content={
                    <span className={style.whiteText}>
                        The club is <span className={style.emphasis}>closed</span> for the season.
                    </span>
                }
            /> 
        )

    } else {
        return
    }
}