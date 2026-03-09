import Heading from "@/components/Heading/Heading"
import NavigationElement from "@/components/WrapperElement/NavigationMenu/NavigationElement/NavigationElement"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import WrapperElement from "@/components/WrapperElement/WrapperElement"
import DividerElement from "@/components/WrapperElement/NavigationMenu/DividerElement/DividerElement"
import RedNavigationElement from "@/components/WrapperElement/NavigationMenu/NavigationElement/RedNavigationElement/RedNavigationElement"
import { URLs } from "@/utils/global"
import { notFound } from "next/navigation"
import sanitizeString from "@/utils/sanitizer"

export const metadata = {
    title: "Club settings | Club-Now",
}

export default async function Page({ params }){
    const readyParams = await params
    const clubId = sanitizeString(readyParams.clubId)
    if(clubId === ""){
        notFound()
    }

    return(
        <>
            <Heading title="Settings" path={`/account/owner/${clubId}`} />
            <WrapperElement>
                <NavigationMenu>
                    <RedNavigationElement
                        path={`/account/owner/${clubId}/settings/delete-club`}
                        icon={`${URLs.assets}/Icons/delete-account-red.svg`}
                        text="Delete club"
                    />
                </NavigationMenu>
            </WrapperElement>
        </>
    )
}