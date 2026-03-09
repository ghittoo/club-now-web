import SearchQueryData from "@/types/SearchQueryData"
import style from "./SearchQuery.module.css"
import DateComponent from "@/utils/Formatter/DateFormatter/DateComponent"
import InformationElement from "@/components/WrapperElement/NavigationMenu/InformationElement/InfomrationElement"
import WrapperElement from "@/components/WrapperElement/WrapperElement"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import { Fragment } from "react"
import { useTranslations } from "next-intl"

function searchQuerytoString(query: SearchQueryData){
    const res = []

    // se c'è un value inserisco nell'array gli elementi, se è il primo allora 
    // non mette la virgola prima del valore altrimenti la mette.
    Object.entries(query).forEach(([key, value]) => {
        if(value){
            res.push(
                <Fragment key={key}>
                    {(res.length !== 0) && ", "}
                    {(key === "date") 
                        ? <DateComponent date={value}/>
                        : value
                    }
                </Fragment>
            )
        }
    })

    return res
}

export default function SearchQuery({query}: {query: SearchQueryData}){
    const t = useTranslations("searchPage.summary")

    return(
        <WrapperElement>
            <NavigationMenu>
                <InformationElement
                    content={
                        <>{t('content')} <span className={style.emphasis}>{searchQuerytoString(query)}</span></>
                    } 
                    tailoredStyle={{
                        textAlign: "center",
                        backgroundColor: "var(--background-secondary)",
                    }}
                />
            </NavigationMenu>
        </WrapperElement>
    )
}