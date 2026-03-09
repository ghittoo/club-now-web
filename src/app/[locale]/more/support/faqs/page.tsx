import Heading from "@/components/Heading/Heading"
import SecodaryInformationElement from "@/components/WrapperElement/NavigationMenu/Input/SecodaryInformationElement/SecodaryInformationElement"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import WrapperElement from "@/components/WrapperElement/WrapperElement"
import { getTranslations } from "next-intl/server"

export default async function Page(){
    const t = await getTranslations("faqs")

    return(
        <>
            <Heading title={t("page.title")} path="/" />
            <WrapperElement>
                <NavigationMenu>
                    <SecodaryInformationElement
                        title={t("questions.one.title")}
                        description={t("questions.one.content")}
                    />
                </NavigationMenu>
                <NavigationMenu>
                    <SecodaryInformationElement 
                        title={t("questions.two.title")}
                        description={t("questions.two.content")}
                    />
                </NavigationMenu>
                <NavigationMenu>
                    <SecodaryInformationElement 
                        title={t("questions.three.title")}
                        description={t("questions.three.content")}
                    />
                </NavigationMenu>
            </WrapperElement>
        </>
    )
}