import style from "./SkeletonImageBlurBgElement.module.css"


interface SkeletonImageBlurBgElementProps{
    tailoredStyle?: React.CSSProperties
}


export default function SkeletonImageBlurBgElement({tailoredStyle}: SkeletonImageBlurBgElementProps){
    return(
        <div className={style.element} style={tailoredStyle}>
        </div>
    )
}