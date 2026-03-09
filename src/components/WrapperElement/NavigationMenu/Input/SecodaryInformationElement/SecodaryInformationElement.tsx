import style from "./SecodaryInformationElement.module.css"

interface SecodaryInformationElementProps{
    title: string, 
    description: string | React.ReactNode, 
    tailoredStyle?: React.CSSProperties
}

export default function SecodaryInformationElement({title, description, tailoredStyle}: SecodaryInformationElementProps){
    return(
        <div className={style.wrapper} style={tailoredStyle}>
            <h2>{title}</h2>
            <p>{description}</p>    
        </div>
    )
}