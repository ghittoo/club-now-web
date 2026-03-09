"use client"

import style from "./DesktopPriceBar.module.css"
import PriceData from "@/types/Price/PriceData"
import TextButtonElement from "@/components/WrapperElement/NavigationMenu/Input/ButtonElement/TextButtonElement/TextButtonElement"
import { Link } from "@/i18n/navigation"

interface DesktopPriceBarProps{
    prices: PriceData[], 
    clubId: string
}

export default function DesktopPriceBar({prices, clubId}: DesktopPriceBarProps){
    let lowestPrice: number
    let currencySymbol: string

    prices.forEach((price, idx) => {
        if (idx === 0){
            lowestPrice = price.pricePerPerson
            currencySymbol = price.currencySymbol

        } else if (price.pricePerPerson < lowestPrice){
            lowestPrice = price.pricePerPerson
            currencySymbol = price.currencySymbol
        }
    })

    return(
        <div className={style.prices}>
            <p>Prices from: <span className={style.emphasis}>{`${lowestPrice}${currencySymbol}`}</span></p>
            <Link href={`/prices/${clubId}`}>
                <TextButtonElement
                    text="See more"
                    handleClick={() => {}}
                    tailoredStyle={{
                        backgroundColor: "var(--blue)",
                    }}
                />
            </Link>
        </div>
    )
}