"use client"

import { useEffect, useState } from "react"
import Heading from "@/components/Heading/Heading"
import { setToken } from "@/utils/actions_authentication"
import { regex } from "@/utils/validator"
import SecurityCodePage from "@/components/SecurityCodePage/SecurityCodePage"
import { privacyPolicyPage, termsOfServicePage, URLs } from "@/utils/global"
import InputCheckboxElement from "@/components/WrapperElement/NavigationMenu/Input/InputCheckboxElement/InputCheckboxElement"
import MainButtonElement from "@/components/WrapperElement/NavigationMenu/Input/ButtonElement/MainButtonElement/MainButtonElement"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import InputPasswordElement from "@/components/WrapperElement/NavigationMenu/Input/InputPasswordElement/InputPasswordElement"
import InputTextElement from "@/components/WrapperElement/NavigationMenu/Input/InputTextElement/InputTextElement"
import WrapperElement from "@/components/WrapperElement/WrapperElement"
import DividerElement from "@/components/WrapperElement/NavigationMenu/DividerElement/DividerElement"
import { useErrorBanner } from "@/components/AppProviders/providers/ErrorBannerProvider"
import { useRouter } from "@/i18n/navigation"
import OwnerRegisterData, { OwnerRegisterError } from "@/types/Account/Owner/Register/OwnerRegisterData"
import { Link } from "@/i18n/navigation"

// const api_postRegister = `${URLs.backend}/api/Account/OwnerRegistration`
// const api_postSecurityCode = `${URLs.backend}/api/Account/OwnerConfirmRegistration`

async function postRegister({ email, password }: OwnerRegisterData): Promise<void> {
    // const response = await fetch(api_postRegister, {
    //     method: 'POST',
    //     headers: { 
    //         'Content-Type': 'application/json'
    //     }, 
    //     body: JSON.stringify({
    //         "email": email,
    //         "password": password
    //     })
    // })

    // if (response.ok){
    //     return

    // } else {
    //     throw {errorBanner: `${await response.text()}`}
    // }

    await new Promise((resolve) => setTimeout(resolve, 500))
}

async function postSecurityCode({ email, securityCode }: OwnerRegisterData): Promise<void> {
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

export default function Page() {
    const [fields, setFields] = useState<OwnerRegisterData>(OwnerRegisterData.createEmpty())
    const [errors, setErrors] = useState<OwnerRegisterError>(OwnerRegisterError.createEmpty())
    const { setErrorBannerMessage } = useErrorBanner()
    const [isPending, setIsPending] = useState<boolean>(false)
    const router = useRouter()
    const [step, setStep] = useState<string>("register")

    useEffect(() => {
        document.title = "Register"
    }, [])

    function handleChange(e): void {
        if (e.target.name === "terms" || e.target.name === "privacy") {
            setFields(fields => ({
                ...fields,
                [e.target.name]: e.target.checked
            }))

        } else {
            setFields(fields => ({
                ...fields,
                [e.target.name]: e.target.value
            }))
        }

        // se presenti toglie i bordi rossi dalla field quando l'utente la modifica
        if (errors[e.target.name] === true) {
            setErrors(errors => ({
                ...errors,
                [e.target.name]: false
            }))
        }
    }

    async function handleRegisterSubmit(): Promise<void> {
        try {
            let fieldErrors = { ...errors }

            if (fields.email === "" || fields.verifyEmail === "" || fields.password === "" || fields.verifyPassword === "") {
                throw {
                    errors: fieldErrors,
                    errorBanner: "All fields must be filled out"
                }

            } else if (!regex.email.test(fields.email)) {
                throw {
                    errors: { ...fieldErrors, email: true },
                    errorBanner: "Invalid email address"
                }

            } else if (fields.verifyEmail !== fields.email) {
                throw {
                    errors: { ...fieldErrors, verifyEmail: true },
                    errorBanner: "Email addresses do not match"
                }

            } else if (!regex.password.test(fields.password)) {
                throw {
                    errors: { ...fieldErrors, password: true },
                    errorBanner: "Invalid password"
                }

            } else if (fields.verifyPassword !== fields.password) {
                throw {
                    errors: { ...fieldErrors, verifyPassword: true },
                    errorBanner: "Passwords do not match"
                }

            } else if (!fields.terms) {
                throw {
                    errors: { ...fieldErrors, terms: true },
                    errorBanner: "You must accept the Terms of Service"
                }

            } else if (!fields.privacy) {
                throw {
                    errors: { ...fieldErrors, privacy: true },
                    errorBanner: "You must accept the Privacy Policy"
                }
            }

            await postRegister(fields)
            setStep("securityCode")

        } catch (error) {
            setErrors(error.errors ?? OwnerRegisterError.createEmpty())
            setErrorBannerMessage(error.errorBanner)
        }
    }

    async function handleSecurityCodeSubmit(): Promise<void> {
        await postSecurityCode(fields)
        router.push("/account/owner")
    }

    if (step === "register") {
        return (
            <>
                <Heading title="Register" path="/account/login" />
                <form onSubmit={e => e.preventDefault()}>
                    <WrapperElement>
                        <NavigationMenu title="Email">
                            <InputTextElement
                                name="email"
                                placeholder="Enter your email address"
                                handleChange={e => handleChange(e)}
                                error={errors.email}
                            />
                            <DividerElement />
                            <InputTextElement
                                name="verifyEmail"
                                placeholder="Verify your email address"
                                handleChange={e => handleChange(e)}
                                error={errors.verifyEmail}
                            />
                        </NavigationMenu>
                        <NavigationMenu
                            title="Password"
                            description="The password must be between 8 and 32 characters and must contain at least one capital letter, one number, and one special character."
                        >
                            <InputPasswordElement
                                name="password"
                                placeholder="Enter your password"
                                handleChange={e => handleChange(e)}
                                error={errors.password}
                            />
                            <DividerElement />
                            <InputPasswordElement
                                name="verifyPassword"
                                placeholder="Verify your password"
                                handleChange={e => handleChange(e)}
                                error={errors.verifyPassword}
                            />
                        </NavigationMenu>
                        <NavigationMenu>
                            <InputCheckboxElement
                                text={<>Accept <Link target="blank" style={{ textDecoration: "underline" }} href={termsOfServicePage}>Terms of Service</Link></>}
                                name="terms"
                                handleChange={e => handleChange(e)}
                                error={errors.terms}
                            />
                            <DividerElement />
                            <InputCheckboxElement
                                text={<>Accept <Link target="blank" style={{ textDecoration: "underline" }} href={privacyPolicyPage}>Privacy Policy</Link></>}
                                name="privacy"
                                handleChange={e => handleChange(e)}
                                error={errors.privacy}
                            />
                        </NavigationMenu>
                        <MainButtonElement
                            text="Register"
                            icon={`${URLs.assets}/Icons/sign-in-black.svg`}
                            handleClick={async () => {
                                setIsPending(true)
                                await handleRegisterSubmit()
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
                resendVerificationCode={handleRegisterSubmit}
            />
        )
    }

}