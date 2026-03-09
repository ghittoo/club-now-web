import Heading from "@/components/Heading/Heading"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import NavigationElement from "@/components/WrapperElement/NavigationMenu/NavigationElement/NavigationElement"
import WrapperElement from "@/components/WrapperElement/WrapperElement"
import DividerElement from "@/components/WrapperElement/NavigationMenu/DividerElement/DividerElement"
import RedNavigationElement from "@/components/WrapperElement/NavigationMenu/NavigationElement/RedNavigationElement/RedNavigationElement"
import { URLs } from "@/utils/global"

export const metadata = {
    title: "Settings",
    description: "Manage your club-now account credentials and personal information.",
}

export default async function Page(){
    return(
        <>
            <Heading title="Settings" path="/account/user" />
            <WrapperElement>
                <NavigationMenu>
                    <NavigationElement 
                        path="/account/user/settings/personal-information"
                        icon={`${URLs.assets}/Icons/edit-account-infos-white.svg`}
                        text="Edit personal information"
                    />
                    <DividerElement />
                    <NavigationElement 
                        path="/account/user/settings/profile-picture"
                        icon={`${URLs.assets}/Icons/profile-picture-white.svg`}
                        text="Edit profile picture"
                    />
                </NavigationMenu>
                <NavigationMenu>
                    <NavigationElement 
                        path="/account/user/settings/email"
                        icon={`${URLs.assets}/Icons/edit-email-white.svg`}
                        text="Edit email address"
                    />
                    <DividerElement />
                    <NavigationElement 
                        path="/account/user/settings/password"
                        icon={`${URLs.assets}/Icons/edit-password-white.svg`}
                        text="Edit password"
                    />
                </NavigationMenu>
                <NavigationMenu>
                    <RedNavigationElement 
                        path="/account/user/settings/delete-account"
                        icon={`${URLs.assets}/Icons/delete-account-red.svg`}
                        text="Delete account"
                    />
                </NavigationMenu>
            </WrapperElement>
        </>
    )
}