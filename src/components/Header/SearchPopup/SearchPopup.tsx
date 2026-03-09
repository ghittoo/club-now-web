import Image from "next/image"
import style from "@/components/Header/SearchPopup/SearchPopup.module.css"
import { useRouter } from "@/i18n/navigation"
import { useEffect, useState } from "react"
import { sanitizeSearchQuery } from "@/utils/sanitizer"
import WrapperElement from "@/components/WrapperElement/WrapperElement"
import MainButtonElement from "@/components/WrapperElement/NavigationMenu/Input/ButtonElement/MainButtonElement/MainButtonElement"
import InputTextElement from "@/components/WrapperElement/NavigationMenu/Input/InputTextElement/InputTextElement"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import InputDateElement from "@/components/WrapperElement/NavigationMenu/Input/InputDateElement/InputDateElement"
import DividerElement from "@/components/WrapperElement/NavigationMenu/DividerElement/DividerElement"
import SearchQueryData from "@/types/SearchQueryData"
import { URLs } from "@/utils/global"
import { useTranslations } from "next-intl"

export default function SearchPopup({ closeSearch }) {
    const [searchQuery, setSearchQuery] = useState<SearchQueryData>(SearchQueryData.createEmpty())
    const [isAdvancedSearchOff, setAdvancedSearch] = useState<boolean>(true)
    const disableSubmitButton = Object.values(searchQuery).every(val => val === "" || val === null)
    const router = useRouter()
    const t = useTranslations("header.searchPopup")

    useEffect(() => {
        document.body.classList.add("overlay")
        document.body.style.overflow = "hidden"

        return (() => {
            document.body.classList.remove("overlay")
            document.body.style.overflow = "visible"
        })

    }, [])

    function handleChange(e): void {
        setSearchQuery(searchQuery => ({
            ...searchQuery,
            [e.target.name]: e.target.value
        }))
    }

    function turnAdvancedSearchOn(): void {
        setAdvancedSearch(false)
    }

    function handleSubmit(): void {
        const queryParams = new URLSearchParams(sanitizeSearchQuery(searchQuery))
        router.push(`/search?${queryParams}`)
    }

    return(
        <div 
            className={style.overlay} 
            onClick={closeSearch}
        >
            <div className={style.searchPopup}>
                <div className={style.heading}>
                    <Image
                        src={`${URLs.assets}/Icons/back-arrow-white.svg`}
                        onClick={closeSearch}
                        width={24}
                        height={24}
                        alt="Close search popup"
                    />
                    <h2>{t("title")}</h2>
                </div>
                <form 
                    onSubmit={e => {
                        e.preventDefault()
                        handleSubmit()
                        closeSearch()
                    }}
                    onClick={e => e.stopPropagation()}
                >
                    <WrapperElement>
                        <NavigationMenu 
                            title={t("city.title")}
                            description={ (isAdvancedSearchOff) &&
                                <span className={style.otherFilters} onClick={turnAdvancedSearchOn}>
                                    {t("otherFilters")}
                                    <Image 
                                        src={`${URLs.assets}/Icons/show-more-gray.svg`}
                                        width={20}
                                        height={20}
                                        alt={t("otherFilters")}
                                    />
                                </span>
                            }
                        >
                            <InputTextElement
                                name="city" 
                                value={searchQuery.city}
                                placeholder={t("city.placeholder")} 
                                handleChange={e => handleChange(e)} 
                            />
                        </NavigationMenu>
                        { (!isAdvancedSearchOff) &&
                            <>
                                <NavigationMenu>
                                    <InputTextElement
                                        name="country" 
                                        value={searchQuery.country}
                                        placeholder={t("country.placeholder")} 
                                        handleChange={e => handleChange(e)} 
                                    />
                                    <DividerElement />
                                    <InputTextElement
                                        name="name" 
                                        value={searchQuery.name}
                                        placeholder={t("clubName.placeholder")} 
                                        handleChange={e => handleChange(e)} 
                                    />
                                </NavigationMenu>
                                <NavigationMenu title={t("date.title")}>
                                    <InputDateElement
                                        text={t("date.placeholder")} 
                                        name="date" 
                                        value={searchQuery.date}
                                        handleChange={e => handleChange(e)} 
                                    />
                                </NavigationMenu>
                            </>
                        }
                        <MainButtonElement 
                            text={t("button")} 
                            icon={`${URLs.assets}/Icons/search-black.svg`}
                            handleClick={() => {
                                handleSubmit()
                                closeSearch()
                            }}
                            disabled={disableSubmitButton}
                        />
                    </WrapperElement>
                </form>
            </div>
        </div>
    )    
}