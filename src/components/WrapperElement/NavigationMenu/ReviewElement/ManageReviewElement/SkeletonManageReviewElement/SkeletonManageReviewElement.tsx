import DividerElement from "../../../DividerElement/DividerElement"
import NavigationMenu from "../../../NavigationMenu"
import style from "./SkeletonManageReviewElement.module.css"

export default function SkeletonManageReviewElement(){
    return(
        <NavigationMenu>
            <div className={style.review_heading} style={{paddingBottom: 12}}>
                <div className={`${style.image} ${style.skeleton}`} />
                <div>
                    <div className={`${style.name} ${style.skeleton}`}/>
                    <div className={`${style.summary} ${style.skeleton}`} />
                </div>
            </div>
            <DividerElement />
            <div className={style.actions}>
                <div className={`${style.button} ${style.skeleton}`}/>
                <div className={`${style.button} ${style.skeleton}`}/>
            </div>
        </NavigationMenu>
    )
}