import style from "./SkeletonSecodaryInformationElement.module.css"

interface SkeletonSecodaryInformationElementProps{
    tailoredStyle: React.CSSProperties
}

export default function SkeletonSecodaryInformationElement({tailoredStyle}: SkeletonSecodaryInformationElementProps){
    return(
        <div className={style.skeleton} style={tailoredStyle}> 
        </div>
    )
}