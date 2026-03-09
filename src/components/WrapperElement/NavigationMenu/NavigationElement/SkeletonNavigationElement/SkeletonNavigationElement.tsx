import style from "./SkeletonNavigationElement.module.css"

interface SkeletonNavigationElementProps{
    tailoredStyle?: React.CSSProperties
}

export default function SkeletonNavigationElement({tailoredStyle}: SkeletonNavigationElementProps){
    return(
        <div className={`${style.element} ${style.skeleton}`} style={tailoredStyle}/>
    )
}