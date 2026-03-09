"use client"

import Image from "next/image"
import style from "./AttributionsButton.module.css"
import { URLs } from "@/utils/global"
import { useState } from "react"
import TextPopup from "../TextPopup/TextPopup"
import { useTranslations } from "next-intl"

interface AttributionsButtonProps{
    attribution: string
}

export default function AttributionsButton({attribution}: AttributionsButtonProps){
    const [isPopupOpen, setIsPopupOpen] = useState<boolean>(false)
    const t = useTranslations("searchPage.guidedSearchRecap.attributions")

    function openPopup(): void {
        setIsPopupOpen(true)
    }

    function closePopup(): void {
        setIsPopupOpen(false)
    }

    return(
        <>
            <div className={style.button} onClick={openPopup}>
                <Image
                    src={`${URLs.assets}/Icons/info-black.svg`}
                    height={16}
                    width={16}
                    alt={`${t("title")}: ${attribution}`}
                />
            </div>
            { isPopupOpen &&
                <TextPopup
                    title={t("title")}
                    text={
                        <span 
                            dangerouslySetInnerHTML={{ __html: attribution }} 
                            className={style.attribution}
                        />
                    }
                    handleClosePopup={closePopup}
                />
            }
        </>
    )
}