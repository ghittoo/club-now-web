import Heading from "@/components/Heading/Heading"
import DividerElement from "@/components/WrapperElement/NavigationMenu/DividerElement/DividerElement"
import NavigationElement from "@/components/WrapperElement/NavigationMenu/NavigationElement/NavigationElement"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import WrapperElement from "@/components/WrapperElement/WrapperElement"
import { URLs } from "@/utils/global"
import { getTranslations } from "next-intl/server"

export default async function Page(){
    const t = await getTranslations("language")

    return(
        <>
            <Heading title={t("page.title")} path="/" />
            <WrapperElement>
                <NavigationMenu>
                    <NavigationElement 
                        path="/"
                        locale="en"
                        icon={`${URLs.assets}/Icons/Languages/gb-round.svg`}
                        text="English"
                    />
                    <DividerElement />
                    <NavigationElement 
                        path="/"
                        locale="it"
                        icon={`${URLs.assets}/Icons/Languages/it-round.svg`}
                        text="Italiano"
                    />
                </NavigationMenu>
            </WrapperElement>
        </>
    )
}