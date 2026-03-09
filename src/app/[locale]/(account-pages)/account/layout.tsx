import ScrollToTop from "@/components/ScrollToTop/ScrollToTop"
import style from "./layout.module.css"

export default function Layout({children}){
    return(
        <div className={style.bodySizedDiv}>
            <ScrollToTop />
            <main className={style.wrapper}>
                {children}
            </main>
        </div>
    )
}