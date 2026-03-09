import ImageBlurBgElement from "@/components/ImageBlurBgElement/ImageBlurBgElement";
import InformationElement from "@/components/WrapperElement/NavigationMenu/InformationElement/InfomrationElement";
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu";
import style from "./GuidedSearchRecap.module.css"
import AttributionsButton from "@/components/AttributionsButton/AttributionsButton";
import { SearchCity } from "@/types/SearchCity";
import { getLocale, getTranslations } from "next-intl/server";

interface GuidedSearchRecapProps {
    city: SearchCity
}

export default async function GuidedSearchRecap({city}: GuidedSearchRecapProps){
    const t = await getTranslations("searchPage.guidedSearchRecap")
    const locale = await getLocale();

    return(
        <NavigationMenu
            tailoredStyle={{
                position: "relative"
            }}
        >
            <ImageBlurBgElement
                url={city.image.url}
                tailoredStyle={{
                    maxHeight: "300px"
                }}    
            />
            <InformationElement
                content={t.rich("content", {
                    place: city.name[locale],
                    emphasis: (chunks) => <span className={style.emphasis}>{chunks}</span>
                })}
                tailoredStyle={{
                    textAlign: "center",
                    backgroundColor: "var(--background-secondary)",
                }}
            />
            { (city.image.attribution !== null) &&
                <div className={style.attributions}>
                    <AttributionsButton attribution={city.image.attribution} />
                </div>
            }
        </NavigationMenu>
    )
}
