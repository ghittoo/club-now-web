import ScrollToTop from "@/components/ScrollToTop/ScrollToTop"
import style from "./layout.module.css"

interface LayoutProps{
    children: React.ReactNode
}

export default function Layout({children}: LayoutProps){
    return(
        <div className={style.bodySizedDiv}>
            <ScrollToTop />
            <main className={style.wrapper}>
                {children}
            </main>
        </div>
    )
}