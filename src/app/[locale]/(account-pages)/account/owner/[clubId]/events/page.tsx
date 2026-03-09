import Heading from "@/components/Heading/Heading"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import NavigationElement from "@/components/WrapperElement/NavigationMenu/NavigationElement/NavigationElement"
import WrapperElement from "@/components/WrapperElement/WrapperElement"
import DividerElement from "@/components/WrapperElement/NavigationMenu/DividerElement/DividerElement"
import { URLs } from "@/utils/global"
import sanitizeString from "@/utils/sanitizer"
import { notFound } from "next/navigation"

export const metadata = {
    title: "Events",
    description: "Add new events to the club, edit existing ones, or delete them.",
}

export default async function Page({ params }){
    const readyParams = await params
    const clubId = sanitizeString(readyParams.clubId)
    if(clubId === ""){
        notFound()
    }
    
    return(
        <>
            <Heading title="Events" path={`/account/owner/${clubId}`} />
            <WrapperElement>
                <NavigationMenu>
                    <NavigationElement 
                        path={`/account/owner/${clubId}/events/add`}
                        icon={`${URLs.assets}/Icons/event-white.svg`}
                        text="Add event"
                    />
                    <DividerElement />
                    <NavigationElement
                        path={`/account/owner/${clubId}/events/manage`}
                        icon={`${URLs.assets}/Icons/manage-events-white.svg`}
                        text="Manage events"
                    />
                </NavigationMenu>
            </WrapperElement>
        </>
    )
}