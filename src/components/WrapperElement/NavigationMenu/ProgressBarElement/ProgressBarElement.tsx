import { JSX } from "react"
import style from "./ProgressBarElement.module.css"

interface ProgressBarElementProps{
    tag: string | number | JSX.Element, 
    progress: number, 
    tailoredStyle?: React.CSSProperties
}

export default function ProgressBarElement({tag, progress, tailoredStyle}: ProgressBarElementProps){
    return(
        <div className={style.element} style={tailoredStyle}>
            <p>{tag}</p>
            <div>
                <div style={{width: `${progress}%`}} />
            </div>
        </div>
    )
}