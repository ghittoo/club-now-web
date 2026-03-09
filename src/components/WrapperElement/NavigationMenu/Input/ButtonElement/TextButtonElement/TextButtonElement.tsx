import style from "./TextButtonElement.module.css"
import { MouseEventHandler } from "react"

interface ButtonElementProps{
    text: string, 
    handleClick?: MouseEventHandler, 
    disabled?: boolean, 
    tailoredStyle?: React.CSSProperties
}

export default function TextButtonElement({text, handleClick, disabled, tailoredStyle}: ButtonElementProps){
    return(
        <button 
            className={style.button} 
            onClick={handleClick}
            disabled={disabled}
            style={tailoredStyle}
        >
            <p>{text}</p>
        </button>
    )
}