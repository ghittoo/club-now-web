"use client"

import Heading from "@/components/Heading/Heading"
import { URLs } from "@/utils/global"
import WrapperElement from "@/components/WrapperElement/WrapperElement"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import NavigationElement from "@/components/WrapperElement/NavigationMenu/NavigationElement/NavigationElement"
import DividerElement from "@/components/WrapperElement/NavigationMenu/DividerElement/DividerElement"

export default function Page() {
    return (
        <>
            <Heading title="Account" path="/" />
            <WrapperElement>
                <NavigationMenu title="Choose account type">
                    <NavigationElement
                        text="Login as User"
                        icon={`${URLs.assets}/Icons/account-white.svg`}
                        path={"/account/user"}
                    />
                    <DividerElement />
                    <NavigationElement
                        text="Login as Owner"
                        icon={`${URLs.assets}/Icons/sign-in-club-white.svg`}
                        path={"/account/owner"}
                    />
                </NavigationMenu>
            </WrapperElement>
        </>
    )
}
