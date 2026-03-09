import Footer from "@/components/Footer/Footer"
import Header from "@/components/Header/Header"
import style from "./layout.module.css"
import ScrollToTop from "@/components/ScrollToTop/ScrollToTop"

export default async function Layout({ children }){
    return(
        <div className={style.bodySizedDiv}>
            <ScrollToTop />
            <Header />
            { children }
            <Footer />
        </div>
    )
}