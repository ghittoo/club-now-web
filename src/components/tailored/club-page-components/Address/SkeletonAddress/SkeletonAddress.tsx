import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import style from "./SkeletonAddress.module.css"

export default function SkeletonAddress(){
    return(
        <NavigationMenu>
            <div className={`${style.address} ${style.skeleton}`}>
            </div>
        </NavigationMenu>
    )
}