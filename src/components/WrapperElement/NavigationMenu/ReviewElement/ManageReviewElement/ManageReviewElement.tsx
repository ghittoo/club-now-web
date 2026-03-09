import Image from "next/image"
import style from "./ManageReviewElement.module.css"
import NavigationMenu from "../../NavigationMenu"
import InformationElement from "../../InformationElement/InfomrationElement"
import RedButtonElement from "../../Input/ButtonElement/RedButtonElement/RedButtonElement"
import DividerElement from "../../DividerElement/DividerElement"
import ButtonElement from "../../Input/ButtonElement/ButtonElement"
import { MouseEventHandler } from "react"
import DateComponent from "@/utils/Formatter/DateFormatter/DateComponent"
import { URLs } from "@/utils/global"

interface ManageReviewElementProps {
    image: string, 
    name: string, 
    rating: number, 
    date: string, 
    review?: string, 
    openPopup: MouseEventHandler,
    deleteRatingOrReview: MouseEventHandler,
    tailoredStyle?: React.CSSProperties
}

export default function ManageReviewElement({image, name, rating, date, review, openPopup, deleteRatingOrReview, tailoredStyle}: ManageReviewElementProps){
    return(
        <NavigationMenu tailoredStyle={tailoredStyle}>
            <div 
                className={style.review_heading}
                style={(review === null) //se non c'è del testo nella recensione imposta il paddingBottom a 12px
                    ? {paddingBottom: 12} 
                    : null
                }    
            >
                <Image
                    src={(image !== null)
                        ? image
                        : `${URLs.assets}/Placeholders/default-user-picture-placeholder.png`
                    }
                    width={48}
                    height={48}
                    alt={`Review from ${name}`}
                />
                <div>
                    <p className={style.name}>{name}</p>
                    <p className={style.date}>
                        <span className={style.starPositve}>{"★".repeat(rating)}</span>
                        <span className={style.starNegative}>{"★".repeat(5 - rating)}</span>
                        {" ⋅ "}
                        <span><DateComponent date={date}/></span>
                    </p>
                </div>
            </div>
            { review &&
                <InformationElement
                    content={review} 
                    tailoredStyle={tailoredStyle}
                />
            }
            <DividerElement />
            <div className={style.actions}>
                <ButtonElement 
                    text="Edit"
                    icon={`${URLs.assets}/Icons/edit-white.svg`}
                    handleClick={openPopup}
                />
                <RedButtonElement 
                    text="Delete"
                    icon={`${URLs.assets}/Icons/delete-red.svg`}
                    handleClick={deleteRatingOrReview}
                />
            </div>
        </NavigationMenu>
    )
}