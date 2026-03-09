"use client"

import { useEffect, useState } from "react"
import Heading from "@/components/Heading/Heading"
import { getToken } from "@/utils/actions_authentication"
import { useParams } from "next/navigation"
import { URLs } from "@/utils/global"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import InputTextElement from "@/components/WrapperElement/NavigationMenu/Input/InputTextElement/InputTextElement"
import WrapperElement from "@/components/WrapperElement/WrapperElement"
import MainButtonElement from "@/components/WrapperElement/NavigationMenu/Input/ButtonElement/MainButtonElement/MainButtonElement"
import { useErrorBanner } from "@/components/AppProviders/providers/ErrorBannerProvider"
import NamePreferences, { NamePreferencesError } from "@/types/Account/Owner/Preferences/NamePreferences"
import sanitizeString from "@/utils/sanitizer"
import { useRouter } from "@/i18n/navigation"

// const api_getName = `${URLs.backend}/api/Club/ClubName`
// const api_postSendName = `${URLs.backend}/api/Club/ModifyName`

async function getName(clubId: string): Promise<string> {
    // const token = await getToken()

    const response = await fetch(`${URLs.frontend}/Mock/Owner/Club/${clubId}/name.json`, {
        method: 'GET',
        headers: {
            'Accept': 'application/json',
            // 'Authorization': token
        }
    })

    if (response.ok) {
        return await response.json() as string

    } else {
        throw { errorBanner: `${await response.text()}` }
    }
}

async function postSendName({ name }: NamePreferences, clubId: string): Promise<void> {
    // try {
    //     const token = await getToken()

    //     const response = await fetch(`${api_postSendName}?clubId=${clubId}`, {
    //         method: 'POST',
    //         headers: { 
    //             'Content-Type': 'application/json',
    //             'Authorization': token
    //         }, 
    //         body: JSON.stringify(name)
    //     })

    //     if (response.ok){
    //         return

    //     } else {
    //         throw {errorBanner: `${await response.text()}`}
    //     }

    // } catch (error) {
    //     throw error
    // }

    await new Promise((resolve) => setTimeout(resolve, 500))
}

export default function Page() {
    const params = useParams()
    const clubId = sanitizeString(params.clubId as string)

    const [fields, setFields] = useState<NamePreferences>(NamePreferences.createEmpty())
    const [errors, setErrors] = useState<NamePreferencesError>(NamePreferencesError.createEmpty())
    const { setErrorBannerMessage } = useErrorBanner()
    const [isPending, setIsPending] = useState(false)
    const router = useRouter()

    useEffect(() => {
        (async () => {
            await loadInPage()
        })()

        document.title = "Edit name"
    }, [])

    async function loadInPage(): Promise<void> {
        const response = await getName(clubId)
        setFields({ name: response })
    }

    function handleChange(e): void {
        setFields({ name: e.target.value })

        // se presenti toglie i bordi rossi dalla field quando l'utente la modifica
        if (errors.name === true) {
            setErrors({ name: false })
        }
    }

    async function handleSubmit(): Promise<void> {
        try {
            let fieldErrors = { ...errors }

            if (fields.name === "")
                throw {
                    errors: { ...fieldErrors, name: true },
                    errorBanner: "You must enter the name of the club"
                }

            await postSendName(fields, clubId)
            router.push(`/account/owner/${clubId}/preferences`)

        } catch (error) {
            setErrors(error.errors ?? NamePreferencesError.createEmpty())
            setErrorBannerMessage(error.errorBanner)
        }
    }

    return (
        <>
            <Heading title="Edit name" path={`/account/owner/${clubId}/preferences`} />
            <form onSubmit={e => e.preventDefault()}>
                <WrapperElement>
                    <NavigationMenu title="Name">
                        <InputTextElement
                            name="name"
                            placeholder="Enter the club name"
                            handleChange={e => handleChange(e)}
                            value={fields.name}
                            error={errors?.name}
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