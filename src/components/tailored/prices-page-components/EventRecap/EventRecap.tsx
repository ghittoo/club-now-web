"use client"

import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import style from "./EventRecap.module.css"
import ImageBlurBgElement from "@/components/ImageBlurBgElement/ImageBlurBgElement"
import InformationElement from "@/components/WrapperElement/NavigationMenu/InformationElement/InfomrationElement"
import DateComponent from "@/utils/Formatter/DateFormatter/DateComponent"
import ActionElement from "@/components/WrapperElement/NavigationMenu/ActionElement/ActionElement"
import DividerElement from "@/components/WrapperElement/NavigationMenu/DividerElement/DividerElement"
import { useState } from "react"
import TextPopup from "@/components/TextPopup/TextPopup"
import { URLs } from "@/utils/global"

interface EventRecapProps{
    image: string
    name: string
    date: string
    clubName: string
    city: string
    rating: number
    description: string
}

export default function EventRecap({image, name, date, clubName, city, rating, description}: EventRecapProps){
    const [isPopupOpen, setIsPopupOpen] = useState<boolean>(false)
    
    function openPopup(): void {
        setIsPopupOpen(true)
    }

    function closePopup(): void {
        setIsPopupOpen(false)
    }

    return(
        <>
            <NavigationMenu>
                <ImageBlurBgElement url={image} />
                <InformationElement
                    content={
                        <>
                            <span className={style.heading}>
                                <span className={style.emphasis}>{name}</span> {`★ ${rating}`}
                            </span>
                            {<DateComponent date={date}/>}
                            <br />
                            {`${clubName}, ${city}`}
                        </>
                    }
                />
                <DividerElement />
                <ActionElement 
                    handleClick={openPopup}
                    icon={`${URLs.assets}/Icons/show-more-blue.svg`}
                    text="Show more"
                    tailoredStyle={{
                        color: "var(--blue)",
                        fontWeight: "normal",
                    }}
                />
            </NavigationMenu>
            { isPopupOpen &&
                <TextPopup
                    title="Description"
                    text={description}
                    handleClosePopup={closePopup}
                />
            }
        </>
    )
}