import EventsHeading from "@/components/tailored/events-page-components/EventsHeading/EventsHeading"
import style from "./layout.module.css"
import sanitizeString from "@/utils/sanitizer"
import ScrollToTop from "@/components/ScrollToTop/ScrollToTop"

export default async function Layout({children, params}){
    const readyParams = await params
    const clubId = sanitizeString(readyParams.id)

    return(
        <div className={style.bodySizedDiv}>
            <ScrollToTop />
            <main className={style.wrapper}>
                <EventsHeading title="Events" path={`/club/${clubId}`} />
                {children}
            </main>
        </div>
    )
}