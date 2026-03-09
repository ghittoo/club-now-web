"use client"

import { useEffect, useState } from "react"
import Heading from "@/components/Heading/Heading"
import { getToken } from "@/utils/actions_authentication"
import { useParams } from "next/navigation"
import { URLs } from "@/utils/global"
import WrapperElement from "@/components/WrapperElement/WrapperElement"
import MainButtonElement from "@/components/WrapperElement/NavigationMenu/Input/ButtonElement/MainButtonElement/MainButtonElement"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import InputTextAreaElement from "@/components/WrapperElement/NavigationMenu/Input/InputTextAreaElement/InputTextAreaElement"
import { useErrorBanner } from "@/components/AppProviders/providers/ErrorBannerProvider"
import DescriptionPreferences, { DescriptionPreferencesError } from "@/types/Account/Owner/Preferences/DescriptionPreferences"
import sanitizeString from "@/utils/sanitizer"
import { useRouter } from "@/i18n/navigation"

// const api_getDescription = `${URLs.backend}/api/Club/Description`
// const api_postSendDescription = `${URLs.backend}/api/Club/ModifyDescription`

async function getDescription(clubId: string): Promise<string> {
    // const token = await getToken()

    const response = await fetch(`${URLs.frontend}/Mock/Owner/Club/${clubId}/description.json`, {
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

async function postSendDescription(fields: DescriptionPreferences, clubId: string): Promise<void> {
    // const token = await getToken()

    // const response = await fetch(`${api_postSendDescription}?clubId=${clubId}`, {
    //     method: 'POST',
    //     headers: { 
    //         'Content-Type': 'application/json',
    //         'Authorization': token
    //     }, 
    //     body: JSON.stringify(fields.description.trim())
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

    const [fields, setFields] = useState<DescriptionPreferences>(DescriptionPreferences.createEmpty())
    const [errors, setErrors] = useState<DescriptionPreferencesError>(DescriptionPreferencesError.createEmpty())
    const { setErrorBannerMessage } = useErrorBanner()
    const [isPending, setIsPending] = useState<boolean>(false)
    const router = useRouter()

    useEffect(() => {
        (async () => {
            await loadInPage()
        })()

        document.title = "Edit description"
    }, [])

    async function loadInPage(): Promise<void> {
        const response = await getDescription(clubId)

        setFields({
            description: response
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
            if (fields.description === "") {
                throw {
                    errors: null,
                    errorBanner: "You must enter the description of the club"
                }
            }

            await postSendDescription(fields, clubId)
            router.push(`/account/owner/${clubId}/preferences`)

        } catch (error) {
            setErrors(error.errors ?? DescriptionPreferencesError.createEmpty())
            setErrorBannerMessage(error.errorBanner)
        }
    }

    return (
        <>
            <Heading title="Edit description" path={`/account/owner/${clubId}/preferences`} />
            <form onSubmit={e => e.preventDefault()}>
                <WrapperElement>
                    <NavigationMenu
                        title="Description"
                        description="In this field, you can enter the description of the club and provide useful information for all customers. Please use the dedicated section for prices and avoid including them in this field."
                    >
                        <InputTextAreaElement
                            name="description"
                            placeholder="Enter the description"
                            handleChange={e => handleChange(e)}
                            value={fields.description}
                            error={errors.description && true}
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