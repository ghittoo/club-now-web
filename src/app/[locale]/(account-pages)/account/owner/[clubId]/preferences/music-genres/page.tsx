"use client"

import { Fragment, useEffect, useState } from "react"
import Heading from "@/components/Heading/Heading"
import { getToken } from "@/utils/actions_authentication"
import { useParams } from "next/navigation"
import { musicGenres } from "@/utils/categoricalData/musicGenres"
import { URLs } from "@/utils/global"
import MainButtonElement from "@/components/WrapperElement/NavigationMenu/Input/ButtonElement/MainButtonElement/MainButtonElement"
import WrapperElement from "@/components/WrapperElement/WrapperElement"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import InputCheckboxElement from "@/components/WrapperElement/NavigationMenu/Input/InputCheckboxElement/InputCheckboxElement"
import DividerElement from "@/components/WrapperElement/NavigationMenu/DividerElement/DividerElement"
import { useErrorBanner } from "@/components/AppProviders/providers/ErrorBannerProvider"
import sanitizeString from "@/utils/sanitizer"
import { useRouter } from "@/i18n/navigation"

// const api_getMusicGenres = `${URLs.backend}/api/Club/MusicalGenres`
// const api_postSendMusicGenres = `${URLs.backend}/api/Club/ModifyMusicalGenres`

async function getMusicGenres(clubId: string) {
    // const token = await getToken()

    const response = await fetch(`${URLs.frontend}/Mock/Owner/Club/${clubId}/music-genres.json`, {
        method: 'GET',
        headers: {
            'Accept': 'application/json',
            // 'Authorization': token
        }
    })

    if (response.ok) {
        return await response.json()

    } else {
        throw { errorBanner: `${await response.text()}` }
    }
}

async function postSendMusicGenres(fields, clubId: string): Promise<void> {
    // const token = await getToken()

    // const response = await fetch(`${api_postSendMusicGenres}?clubId=${clubId}`, {
    //     method: 'POST',
    //     headers: { 
    //         'Content-Type': 'application/json',
    //         'Authorization': token
    //     }, 
    //     body: JSON.stringify(Object.keys(fields).filter(key => fields[key] === true))

    // })

    // if (response.ok){
    //     return

    // } else {
    //     throw {errorBanner: `${await response.text()}`}
    // }

    await new Promise((resolve) => setTimeout(resolve, 500))
}

export default function Page() {
    const params = useParams()
    const clubId = sanitizeString(params.clubId as string)

    const [fields, setFields] = useState(
        musicGenres.reduce((acc, service) => ({ ...acc, [service.id]: false }), {})
    )
    const [errors, setErrors] = useState(
        musicGenres.reduce((acc, service) => ({ ...acc, [service.id]: false }), {})
    )
    const { setErrorBannerMessage } = useErrorBanner()
    const [isPending, setIsPending] = useState<boolean>(false)
    const router = useRouter()

    useEffect(() => {
        (async () => {
            await loadInPage()
        })()

        document.title = "Edit music genres"
    }, [])

    async function loadInPage(): Promise<void> {
        const response = await getMusicGenres(clubId)

        setFields(fields => response.reduce((acc, item) => ({ ...acc, [item]: true }), { ...fields }))
    }

    function handleChange(e): void {
        setFields(fields => ({
            ...fields,
            [e.target.name]: e.target.checked
        }))

        // se presenti toglie i bordi rossi di tutte le field quando l'utente ne clicca una
        if (errors[e.target.name] === true)
            setErrors(errors => Object.keys(errors).reduce((acc, item) => ({ ...acc, [item]: false }), {}))
    }

    function getSelectedLength(): number {
        const length = Object.keys(fields).reduce((acc, item) => {
            if (fields[item] === true)
                return acc + 1

            return acc
        }, 0)

        return length
    }

    async function handleSubmit(): Promise<void> {
        try {
            if (getSelectedLength() < 1) {
                const tempErrors = Object.keys(errors).reduce((acc, item) => {
                    if (fields[item] === true)
                        return acc

                    return { ...acc, [item]: true }
                }, { ...errors })

                throw { errors: tempErrors, errorBanner: "You must select at least one music genre" }
            }

            await postSendMusicGenres(fields, clubId)
            router.push(`/account/owner/${clubId}/preferences`)

        } catch (error) {
            setErrors(error.errors)
            setErrorBannerMessage(error.errorBanner)
        }
    }

    return (
        <>
            <Heading title="Edit music genres" path={`/account/owner/${clubId}/preferences`} />
            <form onSubmit={e => e.preventDefault()}>
                <WrapperElement>
                    <NavigationMenu
                        title="Music genres"
                        description="Select one or more music genres featured by the club."
                    >
                        {
                            musicGenres.map((genre, idx) =>
                                <Fragment key={genre.id}>
                                    <InputCheckboxElement
                                        text={genre.name}
                                        handleChange={e => handleChange(e)}
                                        name={genre.id}
                                        value={fields[genre.id]}
                                        error={errors[genre.id]}
                                    />
                                    {(idx !== musicGenres.length - 1) && <DividerElement />}
                                </Fragment>
                            )
                        }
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