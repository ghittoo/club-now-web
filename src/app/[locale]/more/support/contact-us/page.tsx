import Heading from "@/components/Heading/Heading"
import SecodaryInformationElement from "@/components/WrapperElement/NavigationMenu/Input/SecodaryInformationElement/SecodaryInformationElement"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import WrapperElement from "@/components/WrapperElement/WrapperElement"
import { getTranslations } from "next-intl/server"

export default async function Page(){
    const t = await getTranslations("contactUs")

    return(
        <>
            <Heading title={t("page.title")} path="/" />
            <WrapperElement>
                <NavigationMenu>
                    <SecodaryInformationElement
                        title={t("contact.title")}
                        description={t("contact.email")}
                    />
                </NavigationMenu>
                <NavigationMenu>
                    <SecodaryInformationElement 
                        title={t("more.title")}
                        description={t("more.content")}
                    />
                </NavigationMenu>
            </WrapperElement>
        </>
    )
}