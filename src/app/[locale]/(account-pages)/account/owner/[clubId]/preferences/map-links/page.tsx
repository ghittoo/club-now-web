"use client"

import { useEffect, useState } from "react"
import Heading from "@/components/Heading/Heading"
import { getToken } from "@/utils/actions_authentication"
import { useParams } from "next/navigation"
import { URLs } from "@/utils/global"
import MainButtonElement from "@/components/WrapperElement/NavigationMenu/Input/ButtonElement/MainButtonElement/MainButtonElement"
import WrapperElement from "@/components/WrapperElement/WrapperElement"
import InputTextElement from "@/components/WrapperElement/NavigationMenu/Input/InputTextElement/InputTextElement"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import DividerElement from "@/components/WrapperElement/NavigationMenu/DividerElement/DividerElement"
import { useErrorBanner } from "@/components/AppProviders/providers/ErrorBannerProvider"
import MapsData, { MapsError } from "@/types/Account/Owner/Preferences/MapsData"
import sanitizeString from "@/utils/sanitizer"
import { useRouter } from "@/i18n/navigation"

// const api_getMapLinks = `${URLs.backend}/api/Club/Position`
// const api_postSendMapLinks = `${URLs.backend}/api/Club/ModifyPosition`

async function getMapLinks(clubId: string): Promise<MapsData> {
    // const token = await getToken()

    const response = await fetch(`${URLs.frontend}/Mock/Owner/Club/${clubId}/map-links.json`, {
        method: 'GET',
        headers: {
            'Accept': 'application/json',
            // 'Authorization': token
        }
    })

    if (response.ok) {
        return await response.json() as MapsData

    } else {
        throw { errorBanner: `${await response.text()}` }
    }
}

async function postSendMapLinks({ googleMapsUrl, appleMapsUrl }: MapsData, clubId: string): Promise<void> {
    // const token = await getToken()

    // const response = await fetch(`${api_postSendMapLinks}?clubId=${clubId}`, {
    //     method: 'POST',
    //     headers: { 
    //         'Content-Type': 'application/json',
    //         'Authorization': token
    //     }, 
    //     body: JSON.stringify({
    //         "googleMapsUrl": googleMapsUrl,
    //         "appleMapsUrl": (appleMapsUrl) ? appleMapsUrl : null
    //     })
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

    const [fields, setFields] = useState<MapsData>(MapsData.createEmpty())
    const [errors, setErrors] = useState<MapsError>(MapsError.createEmpty())
    const { setErrorBannerMessage } = useErrorBanner()
    const [isPending, setIsPending] = useState<boolean>(false)
    const router = useRouter()

    useEffect(() => {
        (async () => {
            await loadInPage()
        })()

        document.title = "Edit map links"
    }, [])

    async function loadInPage(): Promise<void> {
        const response = await getMapLinks(clubId)

        setFields({
            googleMapsUrl: response.googleMapsUrl,
            appleMapsUrl: response.appleMapsUrl
        })
    }

    function handleChange(e): void {
        setFields(fields => ({
            ...fields,
            [e.target.name]: e.target.value
        }))

        // se presenti toglie i bordi rossi dalla field quando l'utente la modifica
        if (errors[e.target.name] === true) {
            setErrors(errors => ({
                ...errors,
                [e.target.name]: false
            }))
        }
    }

    async function handleSubmit(): Promise<void> {
        try {
            if (fields.googleMapsUrl === "") {
                throw {
                    errors: null,
                    errorBanner: "You must enter the club's Google maps link"
                }
            }

            await postSendMapLinks(fields, clubId)
            router.push(`/account/owner/${clubId}/preferences`)

        } catch (error) {
            setErrors(error.errors ?? MapsError.createEmpty())
            setErrorBannerMessage(error.errorBanner)
        }
    }

    return (
        <>
            <Heading title="Edit map links" path={`/account/owner/${clubId}/preferences`} />
            <form onSubmit={e => e.preventDefault()}>
                <WrapperElement>
                    <NavigationMenu title="Maps">
                        <InputTextElement
                            name="googleMapsUrl"
                            placeholder="Enter the club's Google Maps link"
                            handleChange={e => handleChange(e)}
                            value={fields.googleMapsUrl}
                            error={errors.googleMapsUrl}
                        />
                        <DividerElement />
                        <InputTextElement
                            name="appleMapsUrl"
                            placeholder="Enter the club's Apple Maps link (Optional)"
                            handleChange={e => handleChange(e)}
                            value={fields.appleMapsUrl}
                            error={errors.appleMapsUrl}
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