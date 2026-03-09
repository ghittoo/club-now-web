"use client"

import ActionElement from "@/components/WrapperElement/NavigationMenu/ActionElement/ActionElement"
import style from "./TemporaryClosure.module.css"
import InformationElement from "@/components/WrapperElement/NavigationMenu/InformationElement/InfomrationElement"
import { TemporaryClosureData } from "@/types/Club/OpeningsData"
import DateComponent from "@/utils/Formatter/DateFormatter/DateComponent"
import { URLs } from "@/utils/global"
import DividerElement from "@/components/WrapperElement/NavigationMenu/DividerElement/DividerElement"
import { JSX, useState } from "react"
import TemporaryClosurePopup from "../TemporaryClosurePopup/TemporaryClosurePopup"

interface TemporaryClosureProps{
    temporaryClosure: TemporaryClosureData, 
    serverDate: string
}

export default function TemporaryClosure({temporaryClosure, serverDate}: TemporaryClosureProps){
    const [isPopupOpen, setIsPopupOpen] = useState<boolean>(false)

    const server = new Date(serverDate)
    const start = new Date(temporaryClosure.start)
    const end = new Date(temporaryClosure.end)

    function openPopup(): void {
        setIsPopupOpen(true)
    }

    function closePopup(): void {
        setIsPopupOpen(false)
    }

    function getContent(): JSX.Element {
        if(server < start){
            return (
                (temporaryClosure.start === temporaryClosure.end)
                    ?   <span className={style.whiteText}>
                            Club <span className={style.emphasis}>closed</span> on <span className={style.emphasis}><DateComponent date={temporaryClosure.start}/></span>.
                        </span>
                    
                    :   <span className={style.whiteText}>
                            Club <span className={style.emphasis}>closed</span> from <span className={style.emphasis}><DateComponent date={temporaryClosure.start}/></span> to <span className={style.emphasis}><DateComponent date={temporaryClosure.end}/></span>.
                        </span>

            )

        } else if (start <= server && server <= end){
            return(
                <span className={style.whiteText}>
                    Club <span className={style.emphasis}>closed</span> until <span className={style.emphasis}><DateComponent date={temporaryClosure.end}/></span>. <br />
                    <span className={style.emphasis}>{temporaryClosure.message}</span>
                </span>
            )
        }
    }

    return(
        <>
            <InformationElement
                tailoredStyle={{
                    backgroundColor: "var(--warning)",
                }}
                content={getContent()}
            />
            <DividerElement tailoredStyle={{backgroundColor: "var(--primary-text"}} />
            <ActionElement 
                handleClick={openPopup}
                icon={`${URLs.assets}/Icons/show-more-white.svg`}
                text="Learn more"
                tailoredStyle={{
                    backgroundColor: "var(--warning)",
                }}
            />
            { isPopupOpen &&
                <TemporaryClosurePopup 
                    start={temporaryClosure.start}
                    end={temporaryClosure.end}
                    message={temporaryClosure.message}
                    handleClosePopup={closePopup}
                />
            }
        </>
    )

}