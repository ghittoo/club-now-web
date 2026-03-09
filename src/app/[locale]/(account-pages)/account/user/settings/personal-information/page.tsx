"use client"

import { getToken } from "@/utils/actions_authentication"
import Heading from "@/components/Heading/Heading"
import { useEffect, useState } from "react"
import { useRouter } from "@/i18n/navigation"
import { regex } from "@/utils/validator"
import { URLs } from "@/utils/global"
import WrapperElement from "@/components/WrapperElement/WrapperElement"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import InputTextElement from "@/components/WrapperElement/NavigationMenu/Input/InputTextElement/InputTextElement"
import MainButtonElement from "@/components/WrapperElement/NavigationMenu/Input/ButtonElement/MainButtonElement/MainButtonElement"
import DividerElement from "@/components/WrapperElement/NavigationMenu/DividerElement/DividerElement"
import { useErrorBanner } from "@/components/AppProviders/providers/ErrorBannerProvider"
import PersonalInformationData, { PersonalInformationError } from "@/types/Account/User/PersonalInformationData"

// const api_getPersonalInformations = `${URLs.backend}/api/Account/GetUserInfo`
// const api_postPersonalInformations = `${URLs.backend}/api/Account/UserModifyInfo`

async function getPersonalInformations(): Promise<PersonalInformationData> {
    // const token = await getToken()

    // const response = await fetch(api_getPersonalInformations, {
    //     method: 'GET',
    //     headers: {
    //         'Accept': 'application/json',
    //         'Authorization': token
    //     }
    // })

    const response = await fetch(`${URLs.frontend}/Mock/User/personalInformation.json`, {
        method: 'GET',
        headers: {
            'Accept': 'application/json',
        }
    })

    if (response.ok) {
        return await response.json() as PersonalInformationData

    } else {
        throw new Error(`${response.status}, ${response.statusText}`)

    }
}

async function postPersonalInformations(fields: PersonalInformationData): Promise<void> {
    // const token = await getToken()

    // const response = await fetch(api_postPersonalInformations, {
    //     method: 'POST',
    //     headers: {
    //         'Content-Type': 'application/json',
    //         'Authorization': token
    //     },
    //     body: JSON.stringify({
    //         "name": fields.name,
    //         "surname": fields.surname
    //     })

    // })

    // if (response.ok) {
    //     return

    // } else {
    //     throw { errorBanner: `${await response.text()}` }
    // }

    await new Promise((resolve) => setTimeout(resolve, 500))
}

export default function Page() {
    const [fields, setFields] = useState<PersonalInformationData>(PersonalInformationData.createEmpty())
    const [errors, setErrors] = useState<PersonalInformationError>(PersonalInformationError.createEmpty())
    const { setErrorBannerMessage } = useErrorBanner()
    const [isPending, setIsPending] = useState<boolean>(false)
    const router = useRouter()

    useEffect(() => {
        (async () => {
            await loadInPage()
        })()

        document.title = "Edit personal information"
    }, [])

    async function loadInPage(): Promise<void> {
        const response = await getPersonalInformations()
        setFields(response)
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
            let fieldErrors = { ...errors }

            if (fields.name === "" || fields.surname === "") {
                throw {
                    errors: fieldErrors,
                    errorBanner: "All fields must be filled out"
                }

            } else if (!regex.name_surname.test(fields.name)) {
                throw {
                    errors: { ...fieldErrors, name: true },
                    errorBanner: "Invalid name, special characters and numbers are not allowed"
                }

            } else if (!regex.name_surname.test(fields.surname)) {
                throw {
                    errors: { ...fieldErrors, surname: true },
                    errorBanner: "Invalid surname, special characters and numbers are not allowed"
                }
            }

            await postPersonalInformations(fields)
            router.push("/account/user/settings")

        } catch (error) {
            setErrors(error.errors ?? PersonalInformationError.createEmpty())
            setErrorBannerMessage(error.errorBanner)
        }
    }

    return (
        <>
            <Heading title="Edit personal information" path="/account/user/settings" />
            <form onSubmit={e => e.preventDefault()}>
                <WrapperElement>
                    <NavigationMenu title="Personal information">
                        <InputTextElement
                            name="name"
                            value={fields.name}
                            placeholder="Enter your name"
                            handleChange={e => handleChange(e)}
                            error={errors.name}
                        />
                        <DividerElement />
                        <InputTextElement
                            name="surname"
                            value={fields.surname}
                            placeholder="Enter your surname"
                            handleChange={e => handleChange(e)}
                            error={errors.surname}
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