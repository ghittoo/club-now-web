"use client"

import { useEffect, useState } from "react"
import ButtonElement from "../ButtonElement"
import { resendVerificationCodeInterval, URLs } from "@/utils/global"

interface ResendVerificationCodeButtonElementProps{
    resendVerificationCode: Function
}

export default function ResendVerificationCodeButtonElement({resendVerificationCode}: ResendVerificationCodeButtonElementProps){
    const [resendInterval, setResendInterval] = useState<number>(0)

    useEffect(() => {
        if (resendInterval > 0) {

            const timer = setInterval(() => {
                setResendInterval(prev => prev - 1000)

            }, 1000)

            return () => clearInterval(timer)
        }

    }, [resendInterval])

    async function handleClick(): Promise<void> {
        resendVerificationCode()
        setResendInterval(resendVerificationCodeInterval)
    }


    return(
        <ButtonElement 
            text={(resendInterval === 0) 
                ? `Resend code`
                : `Send again in ${resendInterval / 1000} seconds`
            }
            icon={`${URLs.assets}/Icons/resend-verification-code-white.svg`}
            handleClick={handleClick}
            disabled={resendInterval !== 0}
        />
    )
}