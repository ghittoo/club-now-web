"use client"

import { useEffect, useState } from "react"
import Heading from "@/components/Heading/Heading"
import { getToken, setToken } from "@/utils/actions_authentication"
import { useRouter } from "@/i18n/navigation"
import { regex } from "@/utils/validator"
import SecurityCodePage from "@/components/SecurityCodePage/SecurityCodePage"
import NewPasswordPage from "@/components/NewPasswordPage/NewPasswordPage"
import { URLs } from "@/utils/global"
import WrapperElement from "@/components/WrapperElement/WrapperElement"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import MainButtonElement from "@/components/WrapperElement/NavigationMenu/Input/ButtonElement/MainButtonElement/MainButtonElement"
import InputTextElement from "@/components/WrapperElement/NavigationMenu/Input/InputTextElement/InputTextElement"
import { useErrorBanner } from "@/components/AppProviders/providers/ErrorBannerProvider"
import ResetPasswordData, { ResetPasswordError } from "@/types/Account/ResetPasswordData"

// const api_postEmail = `${URLs.backend}/api/Account/ResetPasswordStep1`
// const api_postSecurityCode = `${URLs.backend}/api/Account/ResetPasswordStep2`
// const api_postNewPassword = `${URLs.backend}/api/Account/ResetPasswordStep3`

async function postEmail({ email }: ResetPasswordData): Promise<void> {
    // const response = await fetch(api_postEmail, {
    //     method: 'POST',
    //     headers: { 
    //         'Content-Type': 'application/json'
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

async function postSecurityCode({ email, securityCode }: ResetPasswordData): Promise<void> {
    // const response = await fetch(api_postSecurityCode, {
    //     method: 'POST',
    //     headers: { 
    //         'Content-Type': 'application/json'
    //     }, 
    //     body: JSON.stringify({
    //         "email": email,
    //         "securityCode": securityCode
    //     })

    // })

    // if (response.ok){
    //     const token = response.headers.get("x-amzn-Remapped-authorization")
    //     await setToken(token)

    //     return

    // } else {
    //     throw {errorBanner: `${await response.text()}`}
    // }

    await new Promise((resolve) => setTimeout(resolve, 500))
}

async function postNewPassword({ newPassword, securityCode }: ResetPasswordData): Promise<void> {
    // const token = await getToken()

    // const response = await fetch(api_postNewPassword, {
    //     method: 'POST',
    //     headers: { 
    //         'Content-Type': 'application/json',
    //         'Authorization': token
    //     }, 
    //     body: JSON.stringify({
    //         "newPassword": newPassword,
    //         "securityCode": securityCode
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
    const [fields, setFields] = useState<ResetPasswordData>(ResetPasswordData.createEmpty())
    const [errors, setErrors] = useState<ResetPasswordError>(ResetPasswordError.createEmpty())
    const { setErrorBannerMessage } = useErrorBanner()
    const [isPending, setIsPending] = useState<boolean>(false)
    const [step, setStep] = useState<string>("email")
    const router = useRouter()

    useEffect(() => {
        document.title = "Reset password"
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

    async function handleEmailSubmit(): Promise<void> {
        try {
            let fieldErrors = { ...errors }

            if (fields.email === "") {
                throw {
                    errors: { ...fieldErrors, email: true },
                    errorBanner: "Enter an email address"
                }

            } else if (!regex.email.test(fields.email)) {
                throw {
                    errors: { ...fieldErrors, email: true },
                    errorBanner: "Invalid email address"
                }

            }

            await postEmail(fields)
            setStep("securityCode")

        } catch (error) {
            setErrors(error.errors ?? ResetPasswordError.createEmpty())
            setErrorBannerMessage(error.errorBanner)
        }
    }

    async function handleSecurityCodeSubmit(): Promise<void> {
        await postSecurityCode(fields)
        setStep("newPassword")
    }

    async function handleNewPasswordSubmit(): Promise<void> {
        await postNewPassword(fields)
        router.push("/account/user")
    }

    if (step === "email") {
        return (
            <>
                <Heading title="Reset password" path="/account/login" />
                <form onSubmit={e => e.preventDefault()}>
                    <WrapperElement>
                        <NavigationMenu
                            title="Email"
                            description="Enter the email address you registered with."
                        >
                            <InputTextElement
                                name="email"
                                placeholder="Enter your email address"
                                value={fields.email}
                                handleChange={e => handleChange(e)}
                                error={errors.email}
                            />
                        </NavigationMenu>
                        <MainButtonElement
                            text="Continue"
                            icon={`${URLs.assets}/Icons/reset-password-black.svg`}
                            handleClick={async () => {
                                setIsPending(true)
                                await handleEmailSubmit()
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
                path="/account/login"
                fields={fields}
                setFields={setFields}
                submitAction={handleSecurityCodeSubmit}
                resendVerificationCode={handleEmailSubmit}
            />
        )

    } else if (step === "newPassword") {
        return (
            <NewPasswordPage
                path="/account/login"
                fields={fields}
                setFields={setFields}
                submitAction={handleNewPasswordSubmit}
            />
        )
    }
}