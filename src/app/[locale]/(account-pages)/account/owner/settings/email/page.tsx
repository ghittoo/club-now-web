"use client"

import { useEffect, useState } from "react"
import { useRouter } from "@/i18n/navigation"
import SecurityCodePage from "@/components/SecurityCodePage/SecurityCodePage"
import Heading from "@/components/Heading/Heading"
import { regex } from "@/utils/validator"
import { getToken } from "@/utils/actions_authentication"
import { URLs } from "@/utils/global"
import WrapperElement from "@/components/WrapperElement/WrapperElement"
import InputTextElement from "@/components/WrapperElement/NavigationMenu/Input/InputTextElement/InputTextElement"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import MainButtonElement from "@/components/WrapperElement/NavigationMenu/Input/ButtonElement/MainButtonElement/MainButtonElement"
import DividerElement from "@/components/WrapperElement/NavigationMenu/DividerElement/DividerElement"
import { useErrorBanner } from "@/components/AppProviders/providers/ErrorBannerProvider"
import EmailData, { EmailError } from "@/types/Account/EmailData"

// const api_postNewEmail = `${URLs.backend}/api/Account/OwnerModifyEmail`
// const api_postSecurityCode = `${URLs.backend}/api/Account/OwnerConfirmModifyEmail`

async function postNewEmail({ email }: EmailData): Promise<void> {
    // const token = await getToken()

    // const response = await fetch(api_postNewEmail, {
    //     method: 'POST',
    //     headers: { 
    //         'Content-Type': 'application/json',
    //         'Authorization': token
    //     }, 
    //     body: JSON.stringify(email)
    // })

    // if (response.ok){
    //     return

    // } else {
    //     throw {errorBanner: `${await response.text()}`}
    // }

    await new Promise((resolve) => setTimeout(resolve, 500))
}

async function postSecurityCode({ securityCode }: EmailData): Promise<void> {
    // const token = await getToken()

    // const response = await fetch(api_postSecurityCode, {
    //     method: 'POST',
    //     headers: { 
    //         'Content-Type': 'application/json',
    //         'Authorization': token
    //     }, 
    //     body: JSON.stringify(securityCode)
    // })

    // if (response.ok){
    //     return

    // } else {
    //     throw {errorBanner: `${await response.text()}`}
    // }

    await new Promise((resolve) => setTimeout(resolve, 500))
}

export default function Page() {
    const [fields, setFields] = useState<EmailData>(EmailData.createEmpty())
    const [errors, setErrors] = useState<EmailError>(EmailError.createEmpty())
    const { setErrorBannerMessage } = useErrorBanner()
    const [isPending, setIsPending] = useState<boolean>(false)
    const [step, setStep] = useState<string>("newEmail")
    const router = useRouter()

    useEffect(() => {
        document.title = "Edit email address"
    }, [])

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

    async function handleNewEmailClick(): Promise<void> {
        try {
            let fieldErrors = { ...errors }

            if (fields.email === "" || fields.verifyEmail === "") {
                throw {
                    errors: fieldErrors,
                    errorBanner: "All fields must be filled out"
                }

            } else if (!regex.email.test(fields.email)) {
                throw {
                    errors: { ...fieldErrors, email: true },
                    errorBanner: "The new email address is invalid"
                }

            } else if (fields.verifyEmail !== fields.email) {
                throw {
                    errors: { ...fieldErrors, verifyEmail: true },
                    errorBanner: "Email addresses do not match"
                }
            }

            await postNewEmail(fields)
            setStep("securityCode")

        } catch (error) {
            setErrors(error.errors ?? EmailError.createEmpty())
            setErrorBannerMessage(error.errorBanner)
        }
    }

    async function handleSecurityCodeClick(): Promise<void> {
        try {
            await postSecurityCode(fields)
            router.push("/account/owner/settings")

        } catch (error) {
            setErrorBannerMessage(error.errorBanner)
        }
    }

    if (step === "newEmail") {
        return (
            <>
                <Heading title="Edit email address" path="/account/owner/settings" />
                <form onSubmit={e => e.preventDefault()}>
                    <WrapperElement>
                        <NavigationMenu title="Email">
                            <InputTextElement
                                name="email"
                                placeholder="Enter the new email address"
                                handleChange={e => handleChange(e)}
                                error={errors?.email && true}
                            />
                            <DividerElement />
                            <InputTextElement
                                name="verifyEmail"
                                placeholder="Verify the new email address"
                                handleChange={e => handleChange(e)}
                                error={errors?.verifyEmail && true}
                            />
                        </NavigationMenu>
                        <MainButtonElement
                            text="Continue"
                            icon={`${URLs.assets}/Icons/done-black.svg`}
                            handleClick={async () => {
                                setIsPending(true)
                                await handleNewEmailClick()
                                setIsPending(false)
                            }}
                            pending={isPending}
                        />
                    </WrapperElement>
                </form>
            </>
        )

    } else if (step === "securityCode") {
        return (
            <SecurityCodePage
                path="/account/owner/settings"
                fields={fields}
                setFields={setFields}
                submitAction={handleSecurityCodeClick}
                resendVerificationCode={handleNewEmailClick}
            />
        )
    }
}