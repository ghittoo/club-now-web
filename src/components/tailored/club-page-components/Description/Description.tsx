"use client"

import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import InformationElement from "@/components/WrapperElement/NavigationMenu/InformationElement/InfomrationElement"
import { CSSProperties, useState } from "react"
import TextPopup from "@/components/TextPopup/TextPopup"
import DividerElement from "@/components/WrapperElement/NavigationMenu/DividerElement/DividerElement"
import ActionElement from "@/components/WrapperElement/NavigationMenu/ActionElement/ActionElement"
import { URLs } from "@/utils/global"
import { useTranslations } from "next-intl"

interface DescriptionProps{
    description: string
}

export default function Description({description}: DescriptionProps){
    const [isPopupOpen, setIsPopupOpen] = useState<boolean>(false)
    const t = useTranslations("clubPage.description")
    const plainDescriptionStyle: CSSProperties = {                        
        display: '-webkit-box',
        WebkitLineClamp: 4,
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden',
        textOverflow: 'ellipsis'
    }

    function openPopup(): void {
        setIsPopupOpen(true)
    }

    function closePopup(): void {
        setIsPopupOpen(false)
    }

    return(
        <>
            <NavigationMenu 
                title={t("title")} 
                tailoredStyle={{backgroundColor: "var(--background-secondary)"}}
            >
                <InformationElement 
                    content={<span style={plainDescriptionStyle}>{description}</span>} 
                    tailoredStyle={{
                        backgroundColor: "var(--background-secondary)",
                        whiteSpace: "pre-wrap",
                    }}
                />
                <DividerElement />
                <ActionElement 
                    handleClick={openPopup}
                    icon={`${URLs.assets}/Icons/show-more-blue.svg`}
                    text={t("button")}
                    tailoredStyle={{
                        backgroundColor: "var(--background-secondary)",
                        color: "var(--blue)",
                        fontWeight: "normal"
                    }}
                />
            </NavigationMenu>
            { isPopupOpen &&
                <TextPopup 
                    title={t("title")}
                    text={description}
                    handleClosePopup={closePopup}
                />
            }
        </>
    )
}