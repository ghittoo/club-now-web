import { dateFormatter } from "@/utils/Formatter/DateFormatter/dateFormatter"
import style from "./DateElement.module.css"

interface DateElementProps{
    text: string
    date: string
    tailoredStyle?: React.CSSProperties
}

export default function DateElement({text, date, tailoredStyle}: DateElementProps){
    return(
        <div className={style.element} style={tailoredStyle}>
            <p className={style.label}>{text}</p>
            <p className={style.date}>{dateFormatter(date)}</p>
        </div>
    )
}