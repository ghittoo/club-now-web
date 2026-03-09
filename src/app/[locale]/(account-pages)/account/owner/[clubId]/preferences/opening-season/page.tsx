"use client"

import { useErrorBanner } from "@/components/AppProviders/providers/ErrorBannerProvider"
import Heading from "@/components/Heading/Heading"
import DividerElement from "@/components/WrapperElement/NavigationMenu/DividerElement/DividerElement"
import MainButtonElement from "@/components/WrapperElement/NavigationMenu/Input/ButtonElement/MainButtonElement/MainButtonElement"
import InputCheckboxElement from "@/components/WrapperElement/NavigationMenu/Input/InputCheckboxElement/InputCheckboxElement"
import InputDateElement from "@/components/WrapperElement/NavigationMenu/Input/InputDateElement/InputDateElement"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import WrapperElement from "@/components/WrapperElement/WrapperElement"
import OpeningSeasonPreferences, { OpeningSeasonPreferencesError } from "@/types/Account/Owner/Preferences/OpeningSeasonPreferences"
import { getToken } from "@/utils/actions_authentication"
import { URLs } from "@/utils/global"
import sanitizeString from "@/utils/sanitizer"
import { useParams } from "next/navigation"
import { useEffect, useState } from "react"
import { useRouter } from "@/i18n/navigation"

// const api_getOpeningSeason = `${URLs.backend}/api/Club/OpeningSeason`
// const api_postSendOpeningSeason = `${URLs.backend}/api/Club/ModifyOpeningSeason`

async function getOpeningSeason(clubId: string): Promise<OpeningSeasonPreferences> {
    // const token = await getToken()

    const response = await fetch(`${URLs.frontend}/Mock/Owner/Club/${clubId}/opening-season.json`, {
        method: 'GET',
        headers: {
            'Accept': 'application/json',
            // 'Authorization': token
        }
    })

    if (response.ok) {
        return await response.json() as OpeningSeasonPreferences

    } else {
        throw { errorBanner: `${await response.text()}` }
    }
}

async function postSendOpeningSeason({ seasonId, opening, closure }: OpeningSeasonPreferences, clubId: string): Promise<void> {
    // try {
    //     const token = await getToken()

    //     const response = await fetch(`${api_postSendOpeningSeason}?clubId=${clubId}`, {
    //         method: 'POST',
    //         headers: { 
    //             'Content-Type': 'application/json',
    //             'Authorization': token
    //         }, 
    //         body: JSON.stringify({
    //             "seasonId": seasonId,
    //             "opening": (seasonId === 2) ? null : opening,
    //             "closure": (seasonId === 2) ? null : closure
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

    const [fields, setFields] = useState<OpeningSeasonPreferences>(OpeningSeasonPreferences.createEmpty())
    const [errors, setErrors] = useState<OpeningSeasonPreferencesError>(OpeningSeasonPreferencesError.createEmpty())
    const { setErrorBannerMessage } = useErrorBanner()
    const [isPending, setIsPending] = useState<boolean>(false)
    const router = useRouter()

    useEffect(() => {
        (async () => {
            await loadInPage()
        })()

        document.title = "Edit opening season";
    }, []);

    async function loadInPage(): Promise<void> {
        const response = await getOpeningSeason(clubId)

        setFields({
            seasonId: response.seasonId,
            opening: response.opening,
            closure: response.closure
        })
    }

    function handleChange(e): void {
        if (e.target.name === "0" || e.target.name === "1" || e.target.name === "2") {
            setFields(fields => ({
                ...fields,
                seasonId: Number(e.target.name)
            }))

            if (errors.seasonId === true) {
                setErrors(errors => ({
                    ...errors,
                    seasonId: false
                }))
            }

        } else if (e.target.name === "opening" || e.target.name === "closure") {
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

            if (new Date(fields.opening) > new Date(fields.closure))
                throw {
                    errors: { ...fieldErrors, opening: true },
                    errorBanner: "The opening date can not be greater than the closure date"
                }

            await postSendOpeningSeason(fields, clubId)
            router.push(`/account/owner/${clubId}/preferences`)

        } catch (error) {
            setErrors(error.errors ?? OpeningSeasonPreferencesError.createEmpty())
            setErrorBannerMessage(error.errorBanner)
        }
    }

    return (
        <>
            <Heading title="Opening season" path={`/account/owner/${clubId}/preferences`} />
            <form onSubmit={e => e.preventDefault()}>
                <WrapperElement>
                    <NavigationMenu title="Opening season">
                        <InputCheckboxElement
                            text="Summer"
                            handleChange={e => handleChange(e)}
                            name={"0"}
                            value={fields.seasonId === 0}
                            error={errors.seasonId && true}
                        />
                        <DividerElement />
                        <InputCheckboxElement
                            text="Winter"
                            handleChange={e => handleChange(e)}
                            name={"1"}
                            value={fields.seasonId === 1}
                            error={errors.seasonId && true}
                        />
                        <DividerElement />
                        <InputCheckboxElement
                            text="Year-round"
                            handleChange={e => handleChange(e)}
                            name={"2"}
                            value={fields.seasonId === 2}
                            error={errors.seasonId && true}
                        />
                    </NavigationMenu>
                    {(fields.seasonId !== 2) &&
                        <NavigationMenu
                            description="Select the club’s opening season and specify its opening and closure dates. You can modify these dates at any time in the club’s settings."
                        >
                            <InputDateElement
                                text={"Opening"}
                                name={"opening"}
                                handleChange={e => handleChange(e)}
                                value={fields.opening}
                                error={errors.opening && true}
                            />
                            <DividerElement />
                            <InputDateElement
                                text={"Closure"}
                                name={"closure"}
                                handleChange={e => handleChange(e)}
                                value={fields.closure}
                                error={errors.closure && true}
                            />
                        </NavigationMenu>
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