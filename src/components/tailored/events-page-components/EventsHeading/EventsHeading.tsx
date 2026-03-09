import BackButton from "@/components/BackButton/BackButton"
import style from "./EventsHeading.module.css"


interface EventsHeadingProps{
    title: string,
    path: string
}


export default function EventsHeading({title, path}: EventsHeadingProps){
    return(                
        <div className={style.heading}>
            <BackButton path={path} />
            <h2>{title}</h2>
        </div>
    )
}