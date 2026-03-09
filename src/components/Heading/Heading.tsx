import BackButton from "../BackButton/BackButton"
import style from "./Heading.module.css"

interface HeadingProps{
    title: string, 
    path: string
}

export default function Heading({title, path}: HeadingProps){
    return(
        <div className={style.heading}>
            <BackButton path={path} />
            <h2>{title}</h2>
        </div>
    )
}