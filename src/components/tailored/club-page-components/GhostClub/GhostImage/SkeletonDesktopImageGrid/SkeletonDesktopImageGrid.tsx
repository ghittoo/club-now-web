import style from "./SkeletonDesktopImageGrid.module.css"


export default function SkeletonDesktopImageGrid(){
    return(            
        <div className={style.desktop_image_grid}>
            <div className={`${style.first_image} ${style.skeleton}`}></div>
            <div className={`${style.second_image} ${style.skeleton}`}></div>
            <div className={`${style.third_image} ${style.skeleton}`}></div>
            <div className={`${style.fourth_image} ${style.skeleton}`}></div>
            <div className={`${style.fifth_image} ${style.skeleton}`}></div>
        </div>
    )
}