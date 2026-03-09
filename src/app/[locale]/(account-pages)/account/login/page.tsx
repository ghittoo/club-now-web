"use client"

import { useEffect, useState } from "react"
import style from "./page.module.css"
import Heading from "@/components/Heading/Heading"
import { regex } from "@/utils/validator"
import SecurityCodePage from "@/components/SecurityCodePage/SecurityCodePage"
import { setToken } from "@/utils/actions_authentication"
import { useRouter } from "@/i18n/navigation"
import { URLs } from "@/utils/global"
import WrapperElement from "@/components/WrapperElement/WrapperElement"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import InputTextElement from "@/components/WrapperElement/NavigationMenu/Input/InputTextElement/InputTextElement"
import InputPasswordElement from "@/components/WrapperElement/NavigationMenu/Input/InputPasswordElement/InputPasswordElement"
import MainButtonElement from "@/components/WrapperElement/NavigationMenu/Input/ButtonElement/MainButtonElement/MainButtonElement"
import ButtonElement from "@/components/WrapperElement/NavigationMenu/Input/ButtonElement/ButtonElement"
import { useErrorBanner } from "@/components/AppProviders/providers/ErrorBannerProvider"
import UserLoginData, { UserLoginError } from "@/types/Account/User/UserLoginData"
import { Link } from "@/i18n/navigation"

// const api_postLogin = `${URLs.backend}/api/Account/Autentication`
// const api_postSecurityCode = `${URLs.backend}/api/Account/ConfirmAutentication`

async function postLogin({ email, password }: UserLoginData): Promise<void> {
    // const response = await fetch(api_postLogin, {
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

async function postSecurityCode({ email, securityCode }: UserLoginData): Promise<void> {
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
    const [fields, setFields] = useState<UserLoginData>(UserLoginData.createEmpty())
    const [errors, setErrors] = useState<UserLoginError>(UserLoginError.createEmpty())
    const { setErrorBannerMessage } = useErrorBanner()
    const [isPending, setIsPending] = useState<boolean>(false)
    const [step, setStep] = useState<string>("login")
    const router = useRouter()

    useEffect(() => {
        document.title = "Login"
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

    async function handleLoginSubmit(): Promise<void> {
        try {
            let fieldErrors = { ...errors }

            if (fields.email === "" || fields.password === "") {
                throw {
                    errors: fieldErrors,
                    errorBanner: "All fields must be filled out"
                }

            } else if (!regex.email.test(fields.email)) {
                throw {
                    errors: { ...fieldErrors, email: true },
                    errorBanner: "Invalid email address"
                }

            } else if (!regex.password.test(fields.password)) {
                throw {
                    errors: { ...fieldErrors, password: true },
                    errorBanner: "Invalid password"
                }
            }

            await postLogin(fields)
            setStep("securityCode")

        } catch (error) {
            setErrors(error.errors ?? UserLoginError.createEmpty())
            setErrorBannerMessage(error.errorBanner)
        }
    }

    async function handleSecurityCodeSubmit(): Promise<void> {
        await postSecurityCode(fields)
        router.push("/account/user")
    }

    if (step === "login") {
        return (
            <>
                <Heading title="Login" path="/" />
                <form onSubmit={e => e.preventDefault()}>
                    <WrapperElement>
                        <NavigationMenu title="Email" >
                            <InputTextElement
                                name="email"
                                placeholder="Enter your email address"
                                handleChange={e => handleChange(e)}
                                value={fields.email}
                                error={errors.email}
                            />
                        </NavigationMenu>
                        <NavigationMenu
                            title="Password"
                            description={
                                <Link href="/account/reset-password" className={style.resetPassword}>
                                    Forgot password? <span>Reset it here</span>
                                </Link>
                            }
                        >
                            <InputPasswordElement
                                name="password"
                                placeholder="Enter your password"
                                handleChange={e => handleChange(e)}
                                value={fields.password}
                                error={errors.password}
                            />
                        </NavigationMenu>
                        <MainButtonElement
                            text="Login"
                            icon={`${URLs.assets}/Icons/sign-in-black.svg`}
                            handleClick={async () => {
                                setIsPending(true)
                                await handleLoginSubmit()
                                setIsPending(false)
                            }}
                            pending={isPending}
                        />
                        <Link href="/account/user/register">
                            <ButtonElement
                                text="Register"
                                icon={`${URLs.assets}/Icons/register-white.svg`}
                            />
                        </Link>
                        <Link href="/account/owner/register">
                            <ButtonElement
                                text="Register your Club"
                                icon={`${URLs.assets}/Icons/sign-in-club-white.svg`}
                            />
                        </Link>
                    </WrapperElement>
                </form>
            </>
        )

    } else if (step === "securityCode") {
        return (
            <SecurityCodePage
                path="/"
                fields={fields}
                setFields={setFields}
                submitAction={handleSecurityCodeSubmit}
                resendVerificationCode={handleLoginSubmit}
            />
        )
    }
}
