import DeleteClubPage from "@/components/DeleteClubPage/DeleteClubPage"
import { URLs } from "@/utils/global"

export const metadata = {
    title: "Delete club | Club-Now",
    description: "Manage your club.",
}

export default async function Page({ searchParams }){
    const params = await searchParams
    const clubId = params.clubId

    return(
        <DeleteClubPage
            path={`/account/owner/register-club/resume-registration?clubId=${clubId}`} 
            clubId={clubId}
        />
    )
}