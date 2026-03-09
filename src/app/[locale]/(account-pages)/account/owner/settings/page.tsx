import Heading from "@/components/Heading/Heading"
import NavigationElement from "@/components/WrapperElement/NavigationMenu/NavigationElement/NavigationElement"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import WrapperElement from "@/components/WrapperElement/WrapperElement"
import DividerElement from "@/components/WrapperElement/NavigationMenu/DividerElement/DividerElement"
import RedNavigationElement from "@/components/WrapperElement/NavigationMenu/NavigationElement/RedNavigationElement/RedNavigationElement"
import { URLs } from "@/utils/global"

export const metadata = {
    title: "Account settings",
    description: "Manage your account credentials.",
}

export default async function Page(){
    return(
        <>
            <Heading title="Settings" path="/account/owner" />
            <WrapperElement>
                <NavigationMenu>
                    <NavigationElement 
                        path="/account/owner/settings/email"
                        icon={`${URLs.assets}/Icons/edit-email-white.svg`}
                        text="Edit email address"
                    />
                    <DividerElement />
                    <NavigationElement
                        path="/account/owner/settings/password"
                        icon={`${URLs.assets}/Icons/edit-password-white.svg`}
                        text="Edit password"
                    />
                </NavigationMenu>
                <NavigationMenu>
                    <RedNavigationElement
                        path="/account/owner/settings/delete-account"
                        icon={`${URLs.assets}/Icons/delete-account-red.svg`}
                        text="Delete account"
                    />
                </NavigationMenu>
            </WrapperElement>
        </>
    )
}