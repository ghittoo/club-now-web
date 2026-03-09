import style from "./HeadingNoNavigation.module.css"

interface HeadingNoNavigationProps{
    title: string
}

export default function HeadingNoNavigation({title}: HeadingNoNavigationProps){
    return(
        <div className={style.heading}>
            <h2>{title}</h2>
        </div>
    )
}