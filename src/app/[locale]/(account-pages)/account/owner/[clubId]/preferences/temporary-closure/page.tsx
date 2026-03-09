"use client"

import { useErrorBanner } from "@/components/AppProviders/providers/ErrorBannerProvider"
import Heading from "@/components/Heading/Heading"
import DividerElement from "@/components/WrapperElement/NavigationMenu/DividerElement/DividerElement"
import MainButtonElement from "@/components/WrapperElement/NavigationMenu/Input/ButtonElement/MainButtonElement/MainButtonElement"
import InputCheckboxElement from "@/components/WrapperElement/NavigationMenu/Input/InputCheckboxElement/InputCheckboxElement"
import InputDateElement from "@/components/WrapperElement/NavigationMenu/Input/InputDateElement/InputDateElement"
import InputTextAreaElement from "@/components/WrapperElement/NavigationMenu/Input/InputTextAreaElement/InputTextAreaElement"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import WrapperElement from "@/components/WrapperElement/WrapperElement"
import TemporaryClosurePreferences, { TemporaryClosurePreferencesError } from "@/types/Account/Owner/Preferences/TemporaryClosurePreferences"
import { getToken } from "@/utils/actions_authentication"
import { URLs } from "@/utils/global"
import sanitizeString from "@/utils/sanitizer"
import { useParams } from "next/navigation"
import { useEffect, useState } from "react"
import { useRouter } from "@/i18n/navigation"

// const api_getTemporaryClosure = `${URLs.backend}/api/Club/TemporaryClosure`
// const api_postTemporaryClosure = `${URLs.backend}/api/Club/ModifyTemporaryClosure`

async function getTemporaryClosure(clubId: string): Promise<TemporaryClosurePreferences> {
    // const token = await getToken()

    const response = await fetch(`${URLs.frontend}/Mock/Owner/Club/${clubId}/temporary-closure.json`, {
        method: 'GET',
        headers: {
            'Accept': 'application/json',
            // 'Authorization': token
        }
    })

    if (response.ok) {
        return await response.json() as TemporaryClosurePreferences

    } else {
        throw { errorBanner: `${await response.text()}` }
    }
}

async function postTemporaryClosure({ closeTemporarily, start, end, message }: TemporaryClosurePreferences, clubId: string): Promise<void> {
    // try {
    //     const token = await getToken()

    //     const response = await fetch(`${api_postTemporaryClosure}?clubId=${clubId}`, {
    //         method: 'POST',
    //         headers: { 
    //             'Content-Type': 'application/json',
    //             'Authorization': token
    //         }, 
    //         body: JSON.stringify({
    //             "closeTemporarily": closeTemporarily,
    //             "start": (closeTemporarily) ? start : null,
    //             "end": (closeTemporarily) ? end : null,
    //             "message": (closeTemporarily) ? message.trim() : null
    //         })
    //     })

    //     if (response.ok){
    //         return

    //     } else {
    //         throw {errorBanner: `${await response.text()}`}
    //     }

    // } catch (error) {
    //     throw error
    // }

    await new Promise((resolve) => setTimeout(resolve, 500))
}

export default function Page() {
    const params = useParams()
    const clubId = sanitizeString(params.clubId as string)

    const [fields, setFields] = useState<TemporaryClosurePreferences>(TemporaryClosurePreferences.createEmpty())
    const [errors, setErrors] = useState<TemporaryClosurePreferencesError>(TemporaryClosurePreferencesError.createEmpty())
    const { setErrorBannerMessage } = useErrorBanner()
    const [isPending, setIsPending] = useState<boolean>(false)
    const router = useRouter()

    useEffect(() => {
        (async () => {
            await loadInPage()
        })()

        document.title = "Add a temporary closure"
    }, [])

    async function loadInPage(): Promise<void> {
        const response = await getTemporaryClosure(clubId)

        setFields({
            closeTemporarily: response.closeTemporarily,
            start: (response.closeTemporarily) ? response.start : new Date().toISOString().split('T')[0],
            end: (response.closeTemporarily) ? response.end : new Date().toISOString().split('T')[0],
            message: (response.closeTemporarily) ? response.message : ""
        })
    }

    function handleChange(e): void {
        if (e.target.name === "closeTemporarily") {
            setFields(fields => ({
                ...fields,
                [e.target.name]: !fields.closeTemporarily
            }))

            if (errors.closeTemporarily === true) {
                setErrors(errors => ({
                    ...errors,
                    [e.target.name]: false
                }))
            }

        } else {
            setFields(fields => ({
                ...fields,
                [e.target.name]: e.target.value
            }))

            if (errors[e.target.name] === true) {
                setErrors(errors => ({
                    ...errors,
                    [e.target.name]: false
                }))
            }
        }
    }

    async function handleSubmit(): Promise<void> {
        try {
            let fieldErrors = { ...errors }

            if (fields.closeTemporarily) {
                if (new Date(fields.start) > new Date(fields.end))
                    throw {
                        errors: { ...fieldErrors },
                        errorBanner: "The closure start can not be greater than the closure end"
                    }

                else if (fields.message === "")
                    throw {
                        errors: { ...fieldErrors, message: true },
                        errorBanner: "The message cannot be empty"
                    }
            }

            await postTemporaryClosure(fields, clubId)
            router.push(`/account/owner/${clubId}/preferences`)

        } catch (error) {
            setErrors(error.errors ?? TemporaryClosurePreferencesError.createEmpty())
            setErrorBannerMessage(error.errorBanner)
        }
    }

    return (
        <>
            <Heading title="Temporary closure" path={`/account/owner/${clubId}/preferences`} />
            <form onSubmit={e => e.preventDefault()}>
                <WrapperElement>
                    <NavigationMenu
                        title="Temporary Closure"
                        description="To reopen a temporarily closed club uncheck the field above and press confirm."
                    >
                        <InputCheckboxElement
                            text="Close the club temporarily"
                            handleChange={e => handleChange(e)}
                            name={"closeTemporarily"}
                            value={fields.closeTemporarily}
                            error={errors.closeTemporarily && true}
                        />
                    </NavigationMenu>
                    {(fields.closeTemporarily) &&
                        <>
                            <NavigationMenu
                                description="Set the start and end dates for the club's temporary closure. You can modify these dates at any time."
                            >
                                <InputDateElement
                                    text={"Closure start"}
                                    name={"start"}
                                    handleChange={e => handleChange(e)}
                                    value={fields.start}
                                    error={errors.start && true}
                                />
                                <DividerElement />
                                <InputDateElement
                                    text={"Closure end"}
                                    name={"end"}
                                    handleChange={e => handleChange(e)}
                                    value={fields.end}
                                    error={errors.end && true}
                                />
                            </NavigationMenu>
                            <NavigationMenu description={"Enter a message to inform customers why the club is closed."}>
                                <InputTextAreaElement
                                    name={"message"}
                                    placeholder={"Enter a message"}
                                    handleChange={e => handleChange(e)}
                                    value={fields.message}
                                    error={errors.message && true}
                                />
                            </NavigationMenu>
                        </>
                    }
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