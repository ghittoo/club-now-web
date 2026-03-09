import { JSX } from "react"
import style from "./TextElement.module.css"

interface TextElementProps{
    text: string | JSX.Element, 
    tailoredStyle?: React.CSSProperties
}

export default function TextElement({text, tailoredStyle}: TextElementProps){
    return(
        <div className={style.element} style={tailoredStyle}>
            <p>{text}</p>
        </div>
    )
}