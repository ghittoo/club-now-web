import Heading from "@/components/Heading/Heading"
import DividerElement from "@/components/WrapperElement/NavigationMenu/DividerElement/DividerElement"
import NavigationElement from "@/components/WrapperElement/NavigationMenu/NavigationElement/NavigationElement"
import RedNavigationElement from "@/components/WrapperElement/NavigationMenu/NavigationElement/RedNavigationElement/RedNavigationElement"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import WrapperElement from "@/components/WrapperElement/WrapperElement"
import { URLs } from "@/utils/global"

export default async function Page({ searchParams }){
    const params = await searchParams
    const registrationStep = Number(params.registrationStep)
    const clubId = params.clubId

    return(
        <>
            <Heading title="Resume registration" path="/account/owner/" />
            <form>
                <WrapperElement>
                    <NavigationMenu>
                        <NavigationElement 
                            path={`/account/owner/register-club/${registrationStep + 1}?clubId=${clubId}`}
                            icon={`${URLs.assets}/Icons/resume-white.svg`}
                            text="Resume registration"
                        />
                        <DividerElement />
                        <RedNavigationElement 
                            path={`/account/owner/register-club/resume-registration/delete?clubId=${clubId}`}
                            icon={`${URLs.assets}/Icons/delete-red.svg`}
                            text="Delete club"
                        />
                    </NavigationMenu>
                </WrapperElement>
            </form>
        </>
    )
}