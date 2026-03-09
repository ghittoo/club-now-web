"use client"

import { getToken } from "@/utils/actions_authentication"
import { useEffect, useState } from "react"
import { useRouter } from "@/i18n/navigation"
import SecurityCodePage from "@/components/SecurityCodePage/SecurityCodePage"
import NewPasswordPage from "@/components/NewPasswordPage/NewPasswordPage"
import { URLs } from "@/utils/global"
import PasswordData from "@/types/Account/PasswordData"

// const api_sendNewPassword = `${URLs.backend}/api/Account/OwnerModifyPassword`
// const api_checkVerificationCode = `${URLs.backend}/api/Account/OwnerConfirmModifyPassword`

async function fetchSendNewPassword({ newPassword }: PasswordData): Promise<void> {
    // const token = await getToken()

    // const response = await fetch(api_sendNewPassword, {
    //     method: 'POST',
    //     headers: {
    //         'Content-Type': 'application/json',
    //         'Authorization': token
    //     }, 
    //     body: JSON.stringify(newPassword)
    // })

    // if (response.ok){
    //     return

    // }  else {
    //     throw {errorBanner: `${await response.text()}`}
    // }

    await new Promise((resolve) => setTimeout(resolve, 500))
}

async function fetchCheckVerificationCode({ securityCode }: PasswordData): Promise<void> {
    // const token = await getToken()

    // const response = await fetch(api_checkVerificationCode, {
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
    const [fields, setFields] = useState<PasswordData>(PasswordData.createEmpty())
    const [step, setStep] = useState<string>("newPassword")
    const router = useRouter()

    useEffect(() => {
        document.title = "Edit password"
    }, [])

    async function handleNewPasswordSubmit(): Promise<void> {
        await fetchSendNewPassword(fields)
        setStep("verificationCode")
    }

    async function handleVerificationCodeSubmit(): Promise<void> {
        await fetchCheckVerificationCode(fields)
        router.push("/account/owner/settings")
    }

    if (step === "newPassword") {
        return (
            <NewPasswordPage
                path="/account/owner/settings"
                fields={fields}
                setFields={setFields}
                submitAction={handleNewPasswordSubmit}
            />
        )

    } else if (step === "verificationCode") {
        return (
            <SecurityCodePage
                path="/account/owner/settings"
                fields={fields}
                setFields={setFields}
                submitAction={handleVerificationCodeSubmit}
                resendVerificationCode={handleNewPasswordSubmit}
            />
        )
    }
}