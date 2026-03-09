"use client"

import TextButtonElement from "@/components/WrapperElement/NavigationMenu/Input/ButtonElement/TextButtonElement/TextButtonElement"
import style from "./MobilePriceBar.module.css"
import PriceData from "@/types/Price/PriceData"
import { Link } from "@/i18n/navigation"

interface MobilePriceBarProps{
    prices: PriceData[], 
    clubId: string
}

export default function MobilePriceBar({prices, clubId}: MobilePriceBarProps){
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
                        borderRadius: "var(--button-radius2)",
                        backgroundColor: "var(--blue)"
                    }}
                />
            </Link>
        </div>
    )
}