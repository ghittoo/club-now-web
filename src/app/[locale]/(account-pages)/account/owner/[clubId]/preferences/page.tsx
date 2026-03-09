import Heading from "@/components/Heading/Heading"
import { URLs } from "@/utils/global"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import NavigationElement from "@/components/WrapperElement/NavigationMenu/NavigationElement/NavigationElement"
import WrapperElement from "@/components/WrapperElement/WrapperElement"
import DividerElement from "@/components/WrapperElement/NavigationMenu/DividerElement/DividerElement"
import { notFound } from "next/navigation"
import sanitizeString from "@/utils/sanitizer"

export const metadata = {
    title: "Club preferences",
    description: "Manage the preferences of the club.",
}

export default async function Page({ params }){
    const readyParams = await params
    const clubId = sanitizeString(readyParams.clubId)
    if(clubId === ""){
        notFound()
    }

    return(
        <>
            <Heading title="Club preferences" path={`/account/owner/${clubId}`} />
            <WrapperElement>
                <NavigationMenu>
                    <NavigationElement
                        path={`/account/owner/${clubId}/preferences/prices`}
                        icon={`${URLs.assets}/Icons/edit-prices-white.svg`}
                        text="Edit prices"
                    />
                </NavigationMenu>
                <NavigationMenu>
                    <NavigationElement
                        path={`/account/owner/${clubId}/preferences/temporary-closure`}
                        icon={`${URLs.assets}/Icons/temporary-closure-white.svg`}
                        text="Temporary closure"
                    />
                    <DividerElement />
                    <NavigationElement
                        path={`/account/owner/${clubId}/preferences/opening-season`}
                        icon={`${URLs.assets}/Icons/opening-season-white.svg`}
                        text="Opening season"
                    />
                    <DividerElement />
                    <NavigationElement
                        path={`/account/owner/${clubId}/preferences/hours`}
                        icon={`${URLs.assets}/Icons/edit-hours-white.svg`}
                        text="Edit hours"
                    />
                </NavigationMenu>
                <NavigationMenu>
                    <NavigationElement
                        path={`/account/owner/${clubId}/preferences/photos`}
                        icon={`${URLs.assets}/Icons/edit-photos-white.svg`}
                        text="Edit photos"
                    />
                    <DividerElement />
                    <NavigationElement
                        path={`/account/owner/${clubId}/preferences/name`}
                        icon={`${URLs.assets}/Icons/edit-name-white.svg`}
                        text="Edit name"
                    />
                    <DividerElement />
                    <NavigationElement
                        path={`/account/owner/${clubId}/preferences/address`}
                        icon={`${URLs.assets}/Icons/edit-address-white.svg`}
                        text="Edit address"
                    />
                    <DividerElement />
                    <NavigationElement
                        path={`/account/owner/${clubId}/preferences/map-links`}
                        icon={`${URLs.assets}/Icons/edit-maps-links-white.svg`}
                        text="Edit map links"
                    />
                </NavigationMenu>
                <NavigationMenu>
                    <NavigationElement
                        path={`/account/owner/${clubId}/preferences/music-genres`}
                        icon={`${URLs.assets}/Icons/edit-music-genres-white.svg`}
                        text="Edit music genres"
                    />
                    <DividerElement />
                    <NavigationElement
                        path={`/account/owner/${clubId}/preferences/dress-code`}
                        icon={`${URLs.assets}/Icons/edit-dress-code-white.svg`}
                        text="Edit dress code"
                    />
                    <DividerElement />
                    <NavigationElement
                        path={`/account/owner/${clubId}/preferences/services`}
                        icon={`${URLs.assets}/Icons/edit-services-white.svg`}
                        text="Edit services"
                    />
                </NavigationMenu>
                <NavigationMenu>
                    <NavigationElement
                        path={`/account/owner/${clubId}/preferences/description`}
                        icon={`${URLs.assets}/Icons/edit-description-white.svg`}
                        text="Edit description"
                    />
                </NavigationMenu>
            </WrapperElement>
        </>
    )
}