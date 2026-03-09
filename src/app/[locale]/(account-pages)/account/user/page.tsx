import Heading from "@/components/Heading/Heading"
import { getToken } from "@/utils/actions_authentication"
import { notFound } from "next/navigation"
import { URLs } from "@/utils/global"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import NavigationElement from "@/components/WrapperElement/NavigationMenu/NavigationElement/NavigationElement"
import ActionElementLogout from "@/components/WrapperElement/NavigationMenu/ActionElement/ActionElementLogout/ActionElementLogout"
import AccountRecapElement from "@/components/WrapperElement/NavigationMenu/AccountRecapElement/AccountRecapElement"
import WrapperElement from "@/components/WrapperElement/WrapperElement"
import DividerElement from "@/components/WrapperElement/NavigationMenu/DividerElement/DividerElement"
import UserRecapData from "@/types/Account/User/UserRecapData"

// const api_fetchUserData = `${URLs.backend}/api/Account/GetUserInfo`

async function fetchUserData(): Promise<UserRecapData> {
    // const token = await getToken()

    // const response = await fetch(api_fetchUserData, {
    //     method: 'GET', 
    //     headers: { 
    //         'Accept': 'application/json',
    //         'Authorization': token
    //     }
    // })

    const response = await fetch(`${URLs.frontend}/Mock/user/data.json`, {
        method: 'GET',
        headers: {
            'Accept': 'application/json',
        }
    })

    if (response.status === 404) {
        notFound()

    } else if (response.ok) {
        return await response.json() as UserRecapData

    } else {
        throw new Error(`${response.status}, ${response.statusText}`)
    }
}

export const metadata = {
    title: "Account",
    description: "Edit your account settings, check your favorite clubs, or update your profile picture.",
}

export default async function Page() {
    const response = await fetchUserData()

    return (
        <>
            <Heading title="Account" path="/" />
            <WrapperElement>
                <NavigationMenu>
                    <AccountRecapElement
                        fullName={`${response.name} ${response.surname}`}
                        pictureUrl={(response.image !== null)
                            ? response.image
                            : `${URLs.assets}/Placeholders/default-user-picture-placeholder.png`
                        }
                    />
                </NavigationMenu>
                <NavigationMenu title="Preferences">
                    <NavigationElement
                        path="/account/user/favorites"
                        icon={`${URLs.assets}/Icons/add-favorite-white.svg`}
                        text="Favorite clubs"
                    />
                    <DividerElement />
                    <NavigationElement
                        path="/account/user/reviews"
                        icon={`${URLs.assets}/Icons/star-empty-white.svg`}
                        text="Reviews"
                    />
                </NavigationMenu>
                <NavigationMenu>
                    <NavigationElement
                        path="/account/user/add-club"
                        icon={`${URLs.assets}/Icons/add-white.svg`}
                        text="Add a club"
                    />
                </NavigationMenu>
                <NavigationMenu>
                    <NavigationElement
                        path="/account/user/settings"
                        icon={`${URLs.assets}/Icons/settings-white.svg`}
                        text="Settings"
                    />
                </NavigationMenu>
                <NavigationMenu>
                    <ActionElementLogout />
                </NavigationMenu>
            </WrapperElement>
        </>
    )
}