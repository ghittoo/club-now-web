"use client"

import style from "./NoSearchResults.module.css"
import { useState } from "react"
import SearchPopup from "../Header/SearchPopup/SearchPopup"
import MainButtonElement from "../WrapperElement/NavigationMenu/Input/ButtonElement/MainButtonElement/MainButtonElement"
import { URLs } from "@/utils/global"
import { useTranslations } from "next-intl"

export default function NoSearchResults(){
    const [isSearchOpen, setSearchOpen] = useState<boolean>(false)
    const t = useTranslations("searchPage.noResults")

    function openSearch(): void {
        setSearchOpen(true)
    }

    function closeSearch(): void {
        setSearchOpen(false)
    }

    return(
        <>
            <div className={style.banner}>
                <p>{t("title")}</p>
                <MainButtonElement
                    text={t("button")}
                    icon={`${URLs.assets}/Icons/search-black.svg`}
                    handleClick={openSearch}
                    tailoredStyle={{
                        marginTop: "0px",
                        maxWidth: "500px",
                    }}
                />
            </div>
            { isSearchOpen && 
                <SearchPopup closeSearch={closeSearch} />
            }
        </>
    )
}