import DeleteClubPage from "@/components/DeleteClubPage/DeleteClubPage"
import { URLs } from "@/utils/global"
import sanitizeString from "@/utils/sanitizer"
import { notFound } from "next/navigation"

export const metadata = {
    title: "Delete club | Club-Now",
    description: "Manage your club.",
}

export default async function Page({ params }){
    const readyParams = await params
    const clubId = sanitizeString(readyParams.clubId)
    if(clubId === ""){
        notFound()
    }

    return(
        <DeleteClubPage 
            path={`/account/owner/${clubId}/settings`} 
            clubId={clubId}
        />
    )
}