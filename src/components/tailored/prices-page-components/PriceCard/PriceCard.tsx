import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import style from "./PriceCard.module.css"
import DividerElement from "@/components/WrapperElement/NavigationMenu/DividerElement/DividerElement"
import PriceData from "@/types/Price/PriceData"
import priceFormatter from "@/utils/Formatter/PriceFormatter"

export default function PriceCard({accessType, currencySymbol, pricePerPerson, womenDiscountPrice, minParticipants, maxParticipants, additionalInfo}: PriceData){
    return(
        <>
            <NavigationMenu>
                <div className={style.card}>
                    <div className={style.heading}>
                        <p className={style.emphasis}>{accessType}</p>
                        <p >From <span className={style.emphasis}>{priceFormatter(pricePerPerson)}{currencySymbol}</span></p>
                        { (womenDiscountPrice !== null) && 
                            <p className={style.marginTop}>Women's discount <span className={style.emphasis}>{priceFormatter(womenDiscountPrice)}{currencySymbol}</span></p>
                        }
                    </div>
                    <DividerElement />
                    { (minParticipants !== 1 && maxParticipants !== 1)
                        ? <>
                            <p>Minimum {minParticipants} people</p>
                            <p className={style.marginTop}>Maximum {maxParticipants} people</p>
                        </>
                        : <p>Valid for one person only</p>
                    }
                    <DividerElement />
                    <p>{additionalInfo}</p>
                </div>
            </NavigationMenu>
        </>
    )
}