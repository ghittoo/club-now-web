import style from "./WrapperElement.module.css"

interface WrapperElementProps{
    children: React.ReactNode, 
    tailoredStyle?: React.CSSProperties
}

export default function WrapperElement({children, tailoredStyle}: WrapperElementProps){
    return(
        <div className={style.wrapper} style={tailoredStyle}>
            {children}
        </div>
    )
}