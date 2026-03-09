"use client"

import { useEffect, useState } from "react"
import Heading from "@/components/Heading/Heading"
import { getToken } from "@/utils/actions_authentication"
import { useParams } from "next/navigation"
import getDressCodeOptions, { dressCodeMap } from "@/utils/categoricalData/dressCode"
import { URLs } from "@/utils/global"
import WrapperElement from "@/components/WrapperElement/WrapperElement"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import InputSelectElement from "@/components/WrapperElement/NavigationMenu/Input/InputSelectElement/InputSelectElement"
import MainButtonElement from "@/components/WrapperElement/NavigationMenu/Input/ButtonElement/MainButtonElement/MainButtonElement"
import { useErrorBanner } from "@/components/AppProviders/providers/ErrorBannerProvider"
import DressCodePreferences, { DressCodePreferencesError } from "@/types/Account/Owner/Preferences/DressCodePreferences"
import sanitizeString from "@/utils/sanitizer"
import { useRouter } from "@/i18n/navigation"

// const api_getDressCode = `${URLs.backend}/api/Club/DressCode`
// const api_postSendDressCode = `${URLs.backend}/api/Club/ModifyDressCode`

async function getDressCode(clubId: string) {
    // const token = await getToken()

    const response = await fetch(`${URLs.frontend}/Mock/Owner/Club/${clubId}/dress-code.json`, {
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

async function postSendDressCode(fields: DressCodePreferences, clubId: string): Promise<void> {
    // try {
    //     const token = await getToken()

    //     const response = await fetch(`${api_postSendDressCode}?clubId=${clubId}`, {
    //         method: 'POST',
    //         headers: { 
    //             'Content-Type': 'application/json',
    //             'Authorization': token
    //         }, 
    //         body: JSON.stringify(fields.dressCode)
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

    const [fields, setFields] = useState<DressCodePreferences>(DressCodePreferences.createEmpty())
    const [errors, setErrors] = useState<DressCodePreferencesError>(DressCodePreferencesError.createEmpty())
    const { setErrorBannerMessage } = useErrorBanner()
    const [isPending, setIsPending] = useState<boolean>(false)
    const router = useRouter()

    useEffect(() => {
        (async () => {
            await loadInPage()
        })()

        document.title = "Edit dress code"
    }, [])

    async function loadInPage(): Promise<void> {
        const response = await getDressCode(clubId)

        setFields({
            dressCode: response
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
            if (fields.dressCode === "")
                throw { errors: { dressCode: true }, errorBanner: "You must select the dress code of the club" }

            else if (!dressCodeMap.has(fields.dressCode))
                throw { errors: { dressCode: true }, errorBanner: "Invalid dress code" }

            await postSendDressCode(fields, clubId)
            router.push(`/account/owner/${clubId}/preferences`)

        } catch (error) {
            setErrors(error.errors ?? DressCodePreferencesError.createEmpty())
            setErrorBannerMessage(error.errorBanner)
        }
    }

    return (
        <>
            <Heading title="Edit dress code" path={`/account/owner/${clubId}/preferences`} />
            <form onSubmit={e => e.preventDefault()}>
                <WrapperElement>
                    <NavigationMenu
                        title="Dress code"
                        description="Select the general dress code of the club."
                    >
                        <InputSelectElement
                            name="dressCode"
                            value={fields.dressCode}
                            options={getDressCodeOptions()}
                            handleChange={e => handleChange(e)}
                            error={errors.dressCode && true}
                        />
                    </NavigationMenu>
                    <MainButtonElement
                        text="confirm"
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