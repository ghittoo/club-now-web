import Heading from "@/components/Heading/Heading"
import { getToken } from "@/utils/actions_authentication"
import { notFound } from "next/navigation"
import { URLs } from "@/utils/global"
import NavigationElement from "@/components/WrapperElement/NavigationMenu/NavigationElement/NavigationElement"
import ActionElementLogout from "@/components/WrapperElement/NavigationMenu/ActionElement/ActionElementLogout/ActionElementLogout"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import WrapperElement from "@/components/WrapperElement/WrapperElement"
import DividerElement from "@/components/WrapperElement/NavigationMenu/DividerElement/DividerElement"
import OwnerRecapData from "@/types/Account/Owner/OwnerRecapData"
import sanitizeString from "@/utils/sanitizer"
import ClubRecapElement from "@/components/WrapperElement/NavigationMenu/ClubRecapElement/ClubRecapElement"

// const api_getClubData = `${URLs.backend}/api/Account/GetOwnerInfo`

async function fetchGetClubData(clubId: string): Promise<OwnerRecapData> {
    // const token = await getToken()

    const response = await fetch(`${URLs.frontend}/Mock/Owner/Club/${clubId}/data.json`, {
        method: 'GET',
        headers: {
            'Accept': 'application/json',
            // 'Authorization': token
        }
    })

    if (response.status === 404) {
        notFound()

    } else if (response.ok) {
        return await response.json() as OwnerRecapData

    } else {
        throw new Error(`${response.status}, ${response.statusText}`)
    }
}

export const metadata = {
    title: "Manage | Club-Now",
    description: "Edit the club's information, manage the events, change the club's photos, and much more.",
}

export default async function Page({ params }) {
    const readyParams = await params
    const clubId = sanitizeString(readyParams.clubId)
    if (clubId === "") {
        notFound()
    }

    const response = await fetchGetClubData(clubId)

    return (
        <>
            <Heading title="Manage" path="/account/owner" />
            <WrapperElement>
                <NavigationMenu>
                    <ClubRecapElement
                        name={response.clubName}
                        image={response.image}
                        isVerified={response.isVerified}
                    />
                </NavigationMenu>
                <NavigationMenu title="Preferences">
                    <NavigationElement
                        path={`/account/owner/${clubId}/events`}
                        icon={`${URLs.assets}/Icons/event-white.svg`}
                        text="Events"
                    />
                    <DividerElement />
                    <NavigationElement
                        path={`/account/owner/${clubId}/preferences`}
                        icon={`${URLs.assets}/Icons/club-preferences-white.svg`}
                        text="Club preferences"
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
                </NavigationMenu>
                <NavigationMenu>
                    <NavigationElement
                        path={`/account/owner/${clubId}/settings/`}
                        icon={`${URLs.assets}/Icons/settings-white.svg`}
                        text="Settings"
                    />
                </NavigationMenu>
            </WrapperElement>
        </>
    )
}