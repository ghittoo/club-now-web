import Footer from "@/components/Footer/Footer"
import Header from "@/components/Header/Header"
import style from "./layout.module.css"
import ScrollToTop from "@/components/ScrollToTop/ScrollToTop"
import { URLs } from "@/utils/global"
import { getTranslations } from "next-intl/server"

export async function generateMetadata(){
    const t = await getTranslations("homePage.page")

    const title = t("title")
    const description = t("description")
    const url = `${URLs.frontend}`
    const siteName = "Club-Now"

    return{
        title: title,
        description: description,
        openGraph: {
            title: title,
            description: description,
            url: url,
            siteName: siteName,
            images: [
                {
                    url: `${URLs.assets}/Logo/full-logo.jpg`,
                    width: 700,
                    height: 350
                }
            ],
            type: "website"
        },
    }
}

export default function Layout({children}){
    return(
        <div className={style.bodySizedDiv}>
            <ScrollToTop />
            <Header />
            { children }
            <Footer />
        </div>
    )
}