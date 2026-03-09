import style from "./SkeletonFeaturedEvent.module.css"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import WrapperElement from "@/components/WrapperElement/WrapperElement"
import SkeletonNavigationElement from "@/components/WrapperElement/NavigationMenu/NavigationElement/SkeletonNavigationElement/SkeletonNavigationElement"
import SkeletonSecodaryInformationElement from "@/components/WrapperElement/NavigationMenu/Input/SecodaryInformationElement/SkeletonSecodaryInformationElement/SkeletonSecodaryInformationElement"
import SkeletonImageBlurBgElement from "@/components/ImageBlurBgElement/SkeletonImageBlurBgElement/SkeletonImageBlurBgElement"


export default function SkeletonFeaturedEvent(){

    return(
        <WrapperElement>
            <NavigationMenu title={"Events"}>
                <div className={style.eventBanner}>
                    <SkeletonImageBlurBgElement tailoredStyle={{height: "284px"}} />
                    <SkeletonSecodaryInformationElement tailoredStyle={{height: "66px"}} />
                </div>
            </NavigationMenu>
            <NavigationMenu>
                <SkeletonNavigationElement />
            </NavigationMenu>
        </WrapperElement>
    )
}