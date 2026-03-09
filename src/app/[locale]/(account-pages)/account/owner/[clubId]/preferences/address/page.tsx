"use client"

import { useEffect, useState } from "react"
import Heading from "@/components/Heading/Heading"
import { getToken } from "@/utils/actions_authentication"
import { useParams } from "next/navigation"
import { URLs } from "@/utils/global"
import WrapperElement from "@/components/WrapperElement/WrapperElement"
import MainButtonElement from "@/components/WrapperElement/NavigationMenu/Input/ButtonElement/MainButtonElement/MainButtonElement"
import DividerElement from "@/components/WrapperElement/NavigationMenu/DividerElement/DividerElement"
import InputTextElement from "@/components/WrapperElement/NavigationMenu/Input/InputTextElement/InputTextElement"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import { useErrorBanner } from "@/components/AppProviders/providers/ErrorBannerProvider"
import AddressPreferences, { AddressPreferencesError } from "@/types/Account/Owner/Preferences/AddressPreferences"
import sanitizeString from "@/utils/sanitizer"
import { useRouter } from "@/i18n/navigation"

// const api_getAddress = `${URLs.backend}/api/Club/Address`
// const api_postSendAddress = `${URLs.backend}/api/Club/ModifyAddress`

async function getAddress(clubId: string): Promise<AddressPreferences> {
    // const token = await getToken()

    const response = await fetch(`${URLs.frontend}/Mock/Owner/Club/${clubId}/address.json`, {
        method: 'GET',
        headers: {
            'Accept': 'application/json',
            // 'Authorization': token
        }
    })

    if (response.ok) {
        return await response.json() as AddressPreferences

    } else {
        throw { errorBanner: `${await response.text()}` }
    }
}

async function postSendAddress(fields, clubId: string): Promise<void> {
    // const token = await getToken()

    // const response = await fetch(`${api_postSendAddress}?clubId=${clubId}`, {
    //     method: 'POST',
    //     headers: { 
    //         'Content-Type': 'application/json',
    //         'Authorization': token
    //     }, 
    //     body: JSON.stringify({
    //         "country": fields.country,
    //         "city": fields.city,
    //         "area": (fields.area) ? fields.area : null,
    //         "street": fields.street,
    //         "streetNumber": fields.streetNumber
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

    const [fields, setFields] = useState<AddressPreferences>(AddressPreferences.createEmpty())
    const [errors, setErrors] = useState<AddressPreferencesError>(AddressPreferencesError.createEmpty())
    const { setErrorBannerMessage } = useErrorBanner()
    const [isPending, setIsPending] = useState<boolean>(false)
    const router = useRouter()

    useEffect(() => {
        (async () => {
            await loadInPage()
        })()

        document.title = "Edit address"
    }, [])

    async function loadInPage(): Promise<void> {
        const response = await getAddress(clubId)

        setFields({
            country: response.country,
            city: response.city,
            area: response.area, //opzionale
            street: response.street,
            streetNumber: response.streetNumber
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
            if (fields.country === "" || fields.city === "" || fields.street === "" || fields.streetNumber === "") {
                throw { errors: null, errorBanner: "All fields must be filled out" }
            }

            await postSendAddress(fields, clubId)
            router.push(`/account/owner/${clubId}/preferences`)

        } catch (error) {
            setErrors(error.errors ?? AddressPreferencesError.createEmpty())
            setErrorBannerMessage(error.errorBanner)
        }
    }

    return (
        <>
            <Heading title="Edit address" path={`/account/owner/${clubId}/preferences`} />
            <form onSubmit={e => e.preventDefault()}>
                <WrapperElement>
                    <NavigationMenu title="Address">
                        <InputTextElement
                            name="country"
                            placeholder="Enter the country"
                            handleChange={e => handleChange(e)}
                            value={fields.country}
                            error={errors.country && true}
                        />
                        <DividerElement />
                        <InputTextElement
                            name="city"
                            placeholder="Enter the city"
                            handleChange={e => handleChange(e)}
                            value={fields.city}
                            error={errors.city && true}
                        />
                        <DividerElement />
                        <InputTextElement
                            name="area"
                            placeholder="Enter the area (optional)"
                            handleChange={e => handleChange(e)}
                            value={fields.area}
                        />
                        <DividerElement />
                        <InputTextElement
                            name="street"
                            placeholder="Enter the street"
                            handleChange={e => handleChange(e)}
                            value={fields.street}
                            error={errors.street && true}
                        />
                        <DividerElement />
                        <InputTextElement
                            name="streetNumber"
                            placeholder="Enter the street number"
                            handleChange={e => handleChange(e)}
                            value={fields.streetNumber}
                            error={errors.streetNumber && true}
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