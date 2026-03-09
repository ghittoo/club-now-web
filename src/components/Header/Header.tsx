"use client"

import { useState } from "react"
import style from "@/components/Header/Header.module.css"
import Image from "next/image"
import { Link } from "@/i18n/navigation"
import SearchPopup from "./SearchPopup/SearchPopup"
import { URLs } from "@/utils/global"
import { useTranslations } from "next-intl"

export default function Header() {
    const [isSearchOpen, setSearchOpen] = useState<boolean>(false)
    const t = useTranslations("header")

    function openSearch(): void {
        setSearchOpen(true)
    }

    function closeSearch(): void {
        setSearchOpen(false)
    }

    return (
        <header className={style.header}>
            <Link href="/">
                <div className={style.logo}>
                    <Image
                        src={`${URLs.assets}/Logo/header-logo-white.png`}
                        width={185}
                        height={25}
                        alt="Home"
                    />
                </div>
            </Link>
            <div className={style.circularButton} onClick={openSearch}>
                <Image
                    src={`${URLs.assets}/Icons/search-white.svg`}
                    width={24}
                    height={24}
                    alt={t("search.title")}
                />
                <p>{t("search.title")}</p>
            </div>
            {/* <Link href="/account/login" rel="noopener noreferrer"> */}
            <Link href="/account" rel="noopener noreferrer">
                <div className={style.circularButton}>
                    <Image
                        src={`${URLs.assets}/Icons/account-white.svg`}
                        width={24}
                        height={24}
                        alt={t("account.title")}
                    />
                    <p>{t("account.title")}</p>
                </div>
            </Link>
            {isSearchOpen && <SearchPopup closeSearch={closeSearch} />}
        </header>
    )
}