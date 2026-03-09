"use client"

import { useEffect, useState } from "react"
import Heading from "@/components/Heading/Heading"
import { getToken } from "@/utils/actions_authentication"
import { useParams } from "next/navigation"
import Hours from "@/components/Hours/Hours"
import { URLs } from "@/utils/global"
import MainButtonElement from "@/components/WrapperElement/NavigationMenu/Input/ButtonElement/MainButtonElement/MainButtonElement"
import WrapperElement from "@/components/WrapperElement/WrapperElement"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import { useErrorBanner } from "@/components/AppProviders/providers/ErrorBannerProvider"
import OpeningPreferences, { HoursPreferencesError } from "@/types/Account/Owner/Preferences/HoursPreferences"
import HoursPreferences from "@/types/Account/Owner/Preferences/HoursPreferences"
import { HoursData } from "@/types/Club/OpeningsData"
import sanitizeString from "@/utils/sanitizer"
import { useRouter } from "@/i18n/navigation"

// const api_getHours = `${URLs.backend}/api/Club/OpeningHours`
// const api_postSendHours = `${URLs.backend}/api/Club/ModifyOpeningHours`

async function getHours(clubId: string): Promise<HoursData[]> {
    // const token = await getToken()

    const response = await fetch(`${URLs.frontend}/Mock/Owner/Club/${clubId}/hours.json`, {
        method: 'GET',
        headers: {
            'Accept': 'application/json',
            // 'Authorization': token
        }
    })

    if (response.ok) {
        return await response.json()

    } else {
        throw { errorBanner: `${await response.text()}` }
    }
}

async function postSendHours(fields: OpeningPreferences, clubId: string): Promise<void> {
    // const token = await getToken()

    // const response = await fetch(`${api_postSendHours}?clubId=${clubId}`, {
    //     method: 'POST',
    //     headers: { 
    //         'Content-Type': 'application/json',
    //         'Authorization': token
    //     }, 
    //     body: JSON.stringify(
    //         fields.hours.filter(item => item.selected === true).map(item => ({
    //             "day": item.day,
    //             "opening": item.opening,
    //             "closure": item.closure
    //         }))
    //     )
    // })

    // if (response.ok){
    //     return

    // } else {
    //     throw {errorBanner: `${await response.text()}`}
    // }

    await new Promise((resolve) => setTimeout(resolve, 500))
}

export default function Page() {
    const params = useParams()
    const clubId = sanitizeString(params.clubId as string)

    const [fields, setFields] = useState<HoursPreferences>(HoursPreferences.createEmpty())
    const [errors, setErrors] = useState<HoursPreferencesError>(HoursPreferencesError.createEmpty())
    const { setErrorBannerMessage } = useErrorBanner()
    const [isPending, setIsPending] = useState<boolean>(false)
    const router = useRouter()

    useEffect(() => {
        (async () => {
            await loadInPage()
        })()

        document.title = "Edit hours"
    }, [])

    async function loadInPage(): Promise<void> {
        const response = await getHours(clubId)

        setFields(fields => ({
            hours: fields.hours.map(item => {
                if (response.find(respItem => (respItem.day === item.day) && (respItem.opening !== null && respItem.closure !== null))) {
                    return {
                        day: item.day,
                        opening: item.opening,
                        closure: item.closure,
                        selected: true
                    }

                } else {
                    return item
                }
            })
        }))
    }

    async function handleSubmit(): Promise<void> {
        try {
            await postSendHours(fields, clubId)
            router.push(`/account/owner/${clubId}/preferences`)

        } catch (error) {
            setErrors(error.errors ?? HoursPreferencesError.createEmpty())
            setErrorBannerMessage(error.errorBanner)
        }
    }

    return (
        <>
            <Heading title="Edit hours" path={`/account/owner/${clubId}/preferences`} />
            <form onSubmit={e => e.preventDefault()}>
                <WrapperElement>
                    <NavigationMenu title="Opening hours">
                        <Hours
                            fields={fields}
                            setFields={setFields}
                            errors={errors}
                            setErrors={setErrors}
                        />
                    </NavigationMenu>
                    <MainButtonElement
                        text="Confirm"
                        icon={`${URLs.assets}/Icons/done-black.svg`}
                        handleClick={async () => {
                            setIsPending(true)
                            await handleSubmit()
                            setIsPending(false)
                        }}
                        pending={isPending}
                    />
                </WrapperElement>
            </form>
        </>
    )

}