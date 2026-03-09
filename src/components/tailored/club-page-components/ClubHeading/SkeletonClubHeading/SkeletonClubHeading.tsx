import style from "./SkeletonClubHeading.module.css"


export default function SkeletonClubHeading(){
    return(
        <div className={style.ClubHeading}>
            <h2 className={`${style.name} ${style.skeleton}`}></h2> 
            <div className={`${style.averageRating} ${style.skeleton}`}></div>
        </div>
    )
}