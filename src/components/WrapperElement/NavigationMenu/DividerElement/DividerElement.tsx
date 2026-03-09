import style from "./DividerElement.module.css"

interface DividerElementProps{
    tailoredStyle?: React.CSSProperties
}

export default function DividerElement({tailoredStyle}: DividerElementProps){
    return(
        <div className={style.divider} style={tailoredStyle} />
    )
}