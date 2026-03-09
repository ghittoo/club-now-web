import style from "./SkeletonIconButtonElement.module.css"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"


interface SkeletonIconButtonElementProps{
    tailoredStyle?: React.CSSProperties
}


export default function SkeletonIconButtonElement({tailoredStyle}: SkeletonIconButtonElementProps){
    return(
        <NavigationMenu>
            <div className={`${style.element} ${style.skeleton}`} style={tailoredStyle}>
            </div>
        </NavigationMenu>
    )
}