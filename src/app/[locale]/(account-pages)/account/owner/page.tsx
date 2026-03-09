"use client"

import Heading from "@/components/Heading/Heading"
import ActionElementLogout from "@/components/WrapperElement/NavigationMenu/ActionElement/ActionElementLogout/ActionElementLogout"
import NavigationElement from "@/components/WrapperElement/NavigationMenu/NavigationElement/NavigationElement"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import WrapperElement from "@/components/WrapperElement/WrapperElement"
import { getToken } from "@/utils/actions_authentication"
import { finalRegistrationStep, URLs } from "@/utils/global"
import { notFound } from "next/navigation"
import ClubNavigationElement from "@/components/WrapperElement/NavigationMenu/NavigationElement/ClubNavigationElement/ClubNavigationElement"
import OwnedClub from "@/types/Account/Owner/OwnedClub"
import { useEffect, useState } from "react"

// const api_getOwnerClubs = `${URLs.backend}/api/Account/GetOwnerClubs`

async function fetchGetOwnerClubs(): Promise<OwnedClub[]> {
    // const token = await getToken()

    // const response = await fetch(api_getOwnerClubs, {
    //     method: 'GET', 
    //     headers: { 
    //         'Accept': 'application/json',
    //         'Authorization': token
    //     }
    // })

    const response = await fetch(`${URLs.frontend}/Mock/Owner/data.json`, {
        method: 'GET',
        headers: {
            'Accept': 'application/json'
        }
    })

    if (response.status === 404) {
        notFound()

    } else if (response.ok) {
        return await response.json() as OwnedClub[]

    } else {
        throw new Error(`${response.status}, ${response.statusText}`)
    }
}

export default function Page() {
    const [clubs, setClubs] = useState<OwnedClub[]>([])

    useEffect(() => {
        (async () => {
            setClubs(await fetchGetOwnerClubs())
        })()

        document.title = "Manage"
    }, [])

    return (
        <>
            <Heading title="Manage" path="/" />
            <WrapperElement>
                {
                    clubs.map((club) =>
                        <NavigationMenu key={club.clubId}>
                            <ClubNavigationElement
                                path={(club.registrationStep === finalRegistrationStep)
                                    ? `/account/owner/${club.clubId}`
                                    : `/account/owner/register-club/resume-registration?clubId=${club.clubId}&registrationStep=${club.registrationStep}`
                                }
                                name={club.name}
                                image={(club.image !== null)
                                    ? club.image
                                    : `${URLs.assets}/Placeholders/interrupted-registration-placeholder.png`
                                }
                                registrationStep={club.registrationStep}
                                isVerified={club.isVerified}
                                action={() => { }}
                            />
                        </NavigationMenu>
                    )
                }
                <NavigationMenu>
                    <ClubNavigationElement
                        path="/account/owner/register-club/1"
                        name={"Register a club"}
                        image={`${URLs.assets}/Placeholders/register-club-placeholder.png`}
                        registrationStep={finalRegistrationStep} //workaround to hide the registration status message
                        isVerified={true}
                        action={() => { }}
                    />
                </NavigationMenu>
                <NavigationMenu title="More">
                    <NavigationElement
                        path="/account/owner/settings"
                        icon={`${URLs.assets}/Icons/settings-white.svg`}
                        text="Settings"
                    />
                </NavigationMenu>
                <NavigationMenu>
                    <ActionElementLogout />
                </NavigationMenu>
            </WrapperElement>
        </>
    )
}