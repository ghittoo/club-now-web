"use client"

import { useState } from "react"
import Heading from "../Heading/Heading"
import { regex } from "@/utils/validator"
import { URLs } from "@/utils/global"
import WrapperElement from "../WrapperElement/WrapperElement"
import NavigationMenu from "../WrapperElement/NavigationMenu/NavigationMenu"
import InputNumberElement from "../WrapperElement/NavigationMenu/Input/InputNumberElement/inputNumber"
import MainButtonElement from "../WrapperElement/NavigationMenu/Input/ButtonElement/MainButtonElement/MainButtonElement"
import { useErrorBanner } from "../AppProviders/providers/ErrorBannerProvider"
import ResendVerificationCodeButtonElement from "../WrapperElement/NavigationMenu/Input/ButtonElement/ResendVerificationCodeButtonElement/ResendVerificationCodeButtonElement"
import { SecurityCodePageError } from "@/types/Account/SecurityCodePageData"

interface HasSecurityCode {
    securityCode: string
}

interface SecurityCodePageProps<T extends HasSecurityCode>{
    path: string, 
    fields: T, 
    setFields: React.Dispatch<React.SetStateAction<T>>, 
    submitAction: Function, 
    resendVerificationCode: Function
}

export default function SecurityCodePage<T extends HasSecurityCode>({path, fields, setFields, submitAction, resendVerificationCode}: SecurityCodePageProps<T>){
    const [errors, setErrors] = useState<SecurityCodePageError>(SecurityCodePageError.createEmpty())
    const {setErrorBannerMessage} = useErrorBanner()
    const [isPending, setIsPending] = useState<boolean>(false)

    function handleChange(e): void{
        setFields(fields => ({...fields, securityCode: e.target.value}))

        // se presenti toglie i bordi rossi dalla field quando l'utente la modifica
        if(errors.securityCode === true){
            setErrors({securityCode: false})
        }
    }

    async function handleSubmit(): Promise<void> {
        try{
            if (!regex.verificationCode.test(fields.securityCode)){
                throw{
                    errors: {securityCode: true},
                    errorBanner: "Invalid email verification code"
                }
            }
            
            await submitAction()

        } catch(error){
            setErrors(error.errors ?? SecurityCodePageError.createEmpty())
            setErrorBannerMessage(error.errorBanner)
        }
    }

    return(
        <>
            <Heading title="Email verification code" path={path} />
            <form onSubmit={e => e.preventDefault()}>
                <WrapperElement>
                    <NavigationMenu
                        title="Email verification code"
                        description="Enter the 6-digit verification code we just emailed you, if it doesn't show up in the main inbox it may have ended up in spam folder."
                    >
                        <InputNumberElement 
                            name="securityCode"
                            placeholder="Enter the email verification code"
                            handleChange={e => handleChange(e)}
                            value={fields.securityCode}
                            error={errors.securityCode}
                        />
                    </NavigationMenu>
                    <MainButtonElement
                        text="Verify"
                        icon={`${URLs.assets}/Icons/identity-verification-black.svg`}
                        handleClick={async () => {
                            setIsPending(true)
                            await handleSubmit()
                            setIsPending(false)
                        }}
                        pending={isPending}  
                    />
                    <ResendVerificationCodeButtonElement 
                        resendVerificationCode={resendVerificationCode}
                    />
                </WrapperElement>       
            </form>
        </>
    )
}