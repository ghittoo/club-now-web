"use client"

import { useState } from "react"
import Heading from "../Heading/Heading"
import { regex } from "@/utils/validator"
import { URLs } from "@/utils/global"
import WrapperElement from "../WrapperElement/WrapperElement"
import NavigationMenu from "../WrapperElement/NavigationMenu/NavigationMenu"
import InputPasswordElement from "../WrapperElement/NavigationMenu/Input/InputPasswordElement/InputPasswordElement"
import MainButtonElement from "../WrapperElement/NavigationMenu/Input/ButtonElement/MainButtonElement/MainButtonElement"
import DividerElement from "../WrapperElement/NavigationMenu/DividerElement/DividerElement"
import { useErrorBanner } from "../AppProviders/providers/ErrorBannerProvider"
import NewPasswordPageError from "@/types/Account/NewPasswordPageData"

interface HasPasswordProperties {
    newPassword: string,
    verifyNewPassword: string
}

interface NewPasswordPageProps<T extends HasPasswordProperties>{
    path: string, 
    fields: T, 
    setFields: React.Dispatch<React.SetStateAction<T>>, 
    submitAction: Function
}

export default function NewPasswordPage<T extends HasPasswordProperties>({path, fields, setFields, submitAction}: NewPasswordPageProps<T>){
    const [errors, setErrors] = useState<NewPasswordPageError>(NewPasswordPageError.createEmpty())
    const {setErrorBannerMessage} = useErrorBanner()
    const [isPending, setIsPending] = useState<boolean>(false)

    function handleChange(e): void{
        setFields(fields => ({
            ...fields, 
            [e.target.name]: e.target.value
        }))

        if(errors[e.target.name] === true){
            setErrors(errors => ({
                ...errors, 
                [e.target.name]: false
            }))
        }
    }

    async function handleSubmit(): Promise<void> {
        try{
            let fieldErrors = {...errors}
            
            if(fields.newPassword === "" || fields.verifyNewPassword === ""){
                throw{
                    errors: {...fieldErrors}, 
                    errorBanner: "All fields must be filled out"
                }

            } else if (!regex.password.test(fields.newPassword)){
                throw{
                    errors: {...fieldErrors, newPassword: true}, 
                    errorBanner: "The new password is invalid"
                }
            
            } else if (fields.verifyNewPassword !== fields.newPassword){
                throw{
                    errors: {...fieldErrors, verifyNewPassword: true}, 
                    errorBanner: "Passwords do not match"
                }
            }

            await submitAction()

        } catch(error){
            setErrors(error.errors ?? NewPasswordPageError.createEmpty())
            setErrorBannerMessage(error.errorBanner)
        }
    }

    return(
        <>
            <Heading title="New passowrd" path={path} />
            <form onSubmit={e => e.preventDefault()}>
                <WrapperElement>
                    <NavigationMenu 
                        title="New password"
                        description="The password must be between 8 and 32 characters and must contain at least one capital letter, one number, and one special character."
                    >
                        <InputPasswordElement
                            name="newPassword"
                            value={fields.newPassword}
                            placeholder="Enter the new password"
                            handleChange={e => handleChange(e)}
                            error={errors.newPassword}
                        />
                        <DividerElement />
                        <InputPasswordElement
                            name="verifyNewPassword"
                            value={fields.verifyNewPassword}
                            placeholder="Verify the new password"
                            handleChange={e => handleChange(e)}
                            error={errors.verifyNewPassword}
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