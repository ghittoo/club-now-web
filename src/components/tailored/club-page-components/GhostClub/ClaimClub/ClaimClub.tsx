"use client"

import InformationElement from "@/components/WrapperElement/NavigationMenu/InformationElement/InfomrationElement"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import { URLs } from "@/utils/global"
import ClaimClubPopup from "./ClaimClubPopup/ClaimClubPopup"
import { useState } from "react"
import ActionElement from "@/components/WrapperElement/NavigationMenu/ActionElement/ActionElement"
import DividerElement from "@/components/WrapperElement/NavigationMenu/DividerElement/DividerElement"
import { useTranslations } from "next-intl"

export default function ClaimClub(){
    const [isPopupOpen, setPopup] = useState<boolean>(false)
    const t = useTranslations("clubPage.claim")

    function openPopup(): void {
        setPopup(true)
    }

    function closePopup(): void {
        setPopup(false)
    }

    return(
        <>
            <NavigationMenu 
                title={t("title")}
                tailoredStyle={{backgroundColor: "var(--background-secondary)"}}
            >
                <InformationElement
                    content={t("content")}
                    tailoredStyle={{backgroundColor: "var(--background-secondary)"}}
                />
                <DividerElement />
                <ActionElement 
                    text={t("button")}
                    icon={`${URLs.assets}/Icons/claim-club-blue.svg`}
                    handleClick={openPopup}
                    tailoredStyle={{
                        color: "var(--blue)",
                        backgroundColor: "var(--background-secondary)",
                    }}
                />
            </NavigationMenu>
            { isPopupOpen === true &&
                <ClaimClubPopup closePopup={closePopup} />
            }
        </>
    )
}