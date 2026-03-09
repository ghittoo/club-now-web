import WrapperElement from "@/components/WrapperElement/WrapperElement";
import SkeletonClubHeading from "../../ClubHeading/SkeletonClubHeading/SkeletonClubHeading";
import SkeletonDesktopImageGrid from "../../DesktopImageGrid/SkeletonDesktopImageGrid/SkeletonDesktopImageGrid";
import SkeletonMobileImageGrid from "../../MobileImageGrid/SkeletonMobileImageGrid/SkeletonMobileImageGrid";
import SkeletonAddress from "../../Address/SkeletonAddress/SkeletonAddress";
import SkeletonQuickActions from "../../QuickActions/SkeletonQuickActions/SkeletonQuickActions";
import SkeletonFeaturedEvent from "../../FeaturedEvent/SkeletonFeaturedEvent/SkeletonFeaturedEvent";
import style from "../Club.module.css"

export default function SkeletonClub(){
    return(
        <>
            {/* Desktop */}
            <SkeletonDesktopImageGrid />

            {/* Mobile */}
            <SkeletonMobileImageGrid />

            <div className={style.main_container}>
                <div className={style.information}>
                    <SkeletonClubHeading />
                    <WrapperElement>
                        <SkeletonAddress />
                        <SkeletonQuickActions />
                    </WrapperElement>
                    <SkeletonFeaturedEvent />
                </div>
            </div>
        </>
    )
}