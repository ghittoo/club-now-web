import style from "./InformationElement.module.css"

interface InformationElementProps{
    content: string | React.ReactNode,
    tailoredStyle?: React.CSSProperties
}

export default function InformationElement({content, tailoredStyle}: InformationElementProps){
    return(
        <div className={style.wrapper} style={tailoredStyle}>
            <p className={style.content}>{content}</p>    
        </div>
    )
}