import style from "./SkeletonMobileImageGrid.module.css"


export default function SkeletonMobileImageGrid(){
    return(
        <div className={style.mobile_image_grid}>
            <div className={`${style.images} ${style.skeleton}`}></div>
            <div className={`${style.counter}`}></div>
        </div>
    )
}