import SkeletonNavigationElement from "@/components/WrapperElement/NavigationMenu/NavigationElement/SkeletonNavigationElement/SkeletonNavigationElement"
import SkeletonIconButtonElement from "@/components/WrapperElement/NavigationMenu/Input/ButtonElement/IconButtonElement/SkeletonIconButtonElement/SkeletonIconButtonElement"
import WrapperElement from "@/components/WrapperElement/WrapperElement"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"


export default function SkeletonQuickActions(){
    return(
        <WrapperElement 
            tailoredStyle={{gridTemplateColumns: "1fr auto auto"}}
        >
            <NavigationMenu>
                <SkeletonNavigationElement />
            </NavigationMenu>
            <NavigationMenu>
                <SkeletonIconButtonElement />
            </NavigationMenu>
            <NavigationMenu>
                <SkeletonIconButtonElement />
            </NavigationMenu>
        </WrapperElement>
    )
}