"use client"

import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import { useState } from "react"
import { URLs } from "@/utils/global"
import ActionElement from "@/components/WrapperElement/NavigationMenu/ActionElement/ActionElement"
import ReportPopup from "./ReportPopup/ReportPopup"
import { useTranslations } from "next-intl"

export default function ReportElement(){
    const [isPopupOpen, setPopup] = useState<boolean>(false)
    const t = useTranslations("clubPage.report")

    function openPopup(): void {
        setPopup(true)
    }

    function closePopup(): void {
        setPopup(false)
    }

    return(
        <>
            <NavigationMenu tailoredStyle={{backgroundColor: "var(--background-secondary)"}} >
                <ActionElement
                    text={t("button")}
                    icon={`${URLs.assets}/Icons/report-red.svg`}
                    handleClick={openPopup}
                    tailoredStyle={{
                        color: "var(--red)",
                        backgroundColor: "var(--background-secondary)",
                    }}
                />
            </NavigationMenu>
            { isPopupOpen === true &&
                <ReportPopup closePopup={closePopup} />
            }
        </>
    )
}