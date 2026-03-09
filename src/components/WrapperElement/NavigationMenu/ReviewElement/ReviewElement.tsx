import Image from "next/image"
import style from "./ReviewElement.module.css"
import NavigationMenu from "../NavigationMenu"
import InformationElement from "../InformationElement/InfomrationElement"
import DateComponent from "@/utils/Formatter/DateFormatter/DateComponent"
import { URLs } from "@/utils/global"

interface ReviewElementProps{
    image: string, 
    name: string, 
    rating: number, 
    date: string, 
    review?: string, 
    tailoredStyle?: React.CSSProperties
}

export default function ReviewElement({image, name, rating, date, review, tailoredStyle}: ReviewElementProps){
    return(
        <NavigationMenu tailoredStyle={tailoredStyle}>
            <div 
                className={style.review_heading}
                style={(!review) //se non c'è del testo nella recensione imposta il paddingBottom a 12px
                    ? {paddingBottom: 12} 
                    : {}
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
        </NavigationMenu>
    )
}