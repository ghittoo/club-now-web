"use client"

import Heading from "@/components/Heading/Heading"
import { Fragment, useEffect, useState } from "react"
import { getToken } from "@/utils/actions_authentication"
import getDressCodeOptions, { dressCodeMap } from "@/utils/categoricalData/dressCode"
import { musicGenreMap, musicGenres } from "@/utils/categoricalData/musicGenres"
import { URLs } from "@/utils/global"
import WrapperElement from "@/components/WrapperElement/WrapperElement"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import InputTextElement from "@/components/WrapperElement/NavigationMenu/Input/InputTextElement/InputTextElement"
import DividerElement from "@/components/WrapperElement/NavigationMenu/DividerElement/DividerElement"
import InputCheckboxElement from "@/components/WrapperElement/NavigationMenu/Input/InputCheckboxElement/InputCheckboxElement"
import MainButtonElement from "@/components/WrapperElement/NavigationMenu/Input/ButtonElement/MainButtonElement/MainButtonElement"
import InputTextAreaElement from "@/components/WrapperElement/NavigationMenu/Input/InputTextAreaElement/InputTextAreaElement"
import InputSelectElement from "@/components/WrapperElement/NavigationMenu/Input/InputSelectElement/InputSelectElement"
import { useErrorBanner } from "@/components/AppProviders/providers/ErrorBannerProvider"
import { useRouter } from "@/i18n/navigation"
import Step1Data, { Step1Error } from "@/types/Account/Owner/RegisterClub/Step1Data"

// const api_postRegisterStep1 = `${URLs.backend}/api/Club/ClubRegistrationStep1`

async function postRegisterStep1(fields: Step1Data): Promise<string> {
    // try {
    //     const token = await getToken()

    //     const response = await fetch(api_postRegisterStep1, {
    //         method: 'POST',
    //         headers: { 
    //             'Accept': 'application/json',
    //             'Content-Type': 'application/json',
    //             'Authorization': token,
    //         }, 
    //         body: JSON.stringify({
    //             "name": fields.name,
    //             "country": fields.country,
    //             "city": fields.city,
    //             "area": (fields.area.trim() != "") ? fields.area.trim() : null,
    //             "street": fields.street,
    //             "streetNumber": fields.streetNumber,
    //             "musicGenres": fields.musicGenres,
    //             "dressCode": fields.dressCode,
    //             "description": fields.description.trim()
    //         })
    //     })

    //     if (response.ok){
    //         return await response.json() as string

    //     } else {
    //         throw {errorBanner: `${await response.text()}`}
    //     }

    // } catch (error) {
    //     throw error
    // }

    await new Promise((resolve) => setTimeout(resolve, 500))
    return "xyz"
}

export default function Step1() {
    const [fields, setFields] = useState<Step1Data>(Step1Data.createEmpty())
    const [errors, setErrors] = useState<Step1Error>(Step1Error.createEmpty())
    const { setErrorBannerMessage } = useErrorBanner()
    const [isPending, setIsPending] = useState<boolean>(false)
    const router = useRouter()

    useEffect(() => {
        document.title = "Step 1 - Registration"
    }, [])

    function handleChange(e): void {
        if (musicGenreMap.has(e.target.name)) {
            if (fields.musicGenres.find(item => item === e.target.name)) {
                setFields(fields => ({
                    ...fields,
                    musicGenres: fields.musicGenres.filter(item => item !== e.target.name)
                }))

            } else {
                setFields(fields => ({
                    ...fields,
                    musicGenres: [
                        ...fields["musicGenres"],
                        e.target.name
                    ]
                }))
            }

        } else {
            setFields(fields => ({
                ...fields,
                [e.target.name]: e.target.value
            }))
        }

        // se presenti toglie i bordi rossi dalla field quando l'utente la modifica
        // la sezione music genres è gestita in modo speciale, quando ne clicco una anche gli errori su tutte le altre checkbox vengono rimossi
        if (musicGenreMap.has(e.target.name)) {
            setErrors(errors => ({
                ...errors,
                ["musicGenres"]: false
            }))

        } else if (errors[e.target.name] === true) {
            setErrors(errors => ({
                ...errors,
                [e.target.name]: false
            }))
        }
    }

    async function handleStep1Submit(): Promise<void> {
        try {
            let fieldErrors = { ...errors }

            if (fields.name === "" || fields.country === "" || fields.city === "" || fields.street === "" || fields.streetNumber === "" || fields.musicGenres.length === 0 || fields.dressCode === "" || fields.description === "") {
                throw {
                    errors: fieldErrors,
                    errorBanner: "All fields must be filled out"
                }

            } else if (fields.musicGenres.length > musicGenreMap.size) {
                throw {
                    errors: { ...fieldErrors, dressCode: true },
                    errorBanner: "Invalid music genres"
                }

            } else if (!fields.musicGenres.every(musicGenre => musicGenreMap.has(musicGenre))) {
                throw {
                    errors: { ...fieldErrors, dressCode: true },
                    errorBanner: "Invalid music genre"
                }

            } else if (!dressCodeMap.has(fields.dressCode)) {
                throw {
                    errors: { ...fieldErrors, dressCode: true },
                    errorBanner: "Invalid dress code"
                }
            }

            const clubId = await postRegisterStep1(fields)
            router.push(`/account/owner/register-club/2?clubId=${clubId}`)

        } catch (error) {
            console.log(error)
            setErrors(error.errors ?? Step1Error.createEmpty())
            setErrorBannerMessage(error.errorBanner)
        }
    }

    return (
        <>
            <Heading title="Club details" path="/account/owner/" />
            <form onSubmit={e => e.preventDefault()}>
                <WrapperElement>
                    <NavigationMenu title="Name">
                        <InputTextElement
                            name="name"
                            placeholder="Enter the club name"
                            handleChange={e => handleChange(e)}
                            error={errors.name}
                        />
                    </NavigationMenu>
                    <NavigationMenu title="Address">
                        <InputTextElement
                            name="country"
                            placeholder="Enter the country"
                            handleChange={e => handleChange(e)}
                            error={errors.country}
                        />
                        <DividerElement />
                        <InputTextElement
                            name="city"
                            placeholder="Enter the city"
                            handleChange={e => handleChange(e)}
                            error={errors.city}
                        />
                        <DividerElement />
                        <InputTextElement
                            name="area"
                            placeholder="Enter the area (optional)"
                            handleChange={e => handleChange(e)}
                            error={errors.area}
                        />
                        <DividerElement />
                        <InputTextElement
                            name="street"
                            placeholder="Enter the street"
                            handleChange={e => handleChange(e)}
                            error={errors.street}
                        />
                        <DividerElement />
                        <InputTextElement
                            name="streetNumber"
                            placeholder="Enter the street number"
                            handleChange={e => handleChange(e)}
                            error={errors.streetNumber}
                        />
                    </NavigationMenu>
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
                                        error={errors.musicGenres && true}
                                    />
                                    {(idx !== musicGenres.length - 1) && <DividerElement />}
                                </Fragment>
                            )
                        }

                    </NavigationMenu>
                    <NavigationMenu
                        title="Dress code"
                        description="Select the general dress code of the club."
                    >
                        <InputSelectElement
                            name="dressCode"
                            value={fields.dressCode}
                            options={getDressCodeOptions()}
                            handleChange={e => handleChange(e)}
                            error={errors.dressCode}
                        />
                    </NavigationMenu>
                    <NavigationMenu
                        title="Description"
                        description="In this field, you can enter the description of the club and provide useful information for all customers. Please use the dedicated section for prices and avoid including them in this field."
                    >
                        <InputTextAreaElement
                            name="description"
                            value={fields.description}
                            placeholder="Enter the description"
                            handleChange={e => handleChange(e)}
                            error={errors?.description}
                        />
                    </NavigationMenu>
                    <MainButtonElement
                        text="Proceed with registration"
                        icon={`${URLs.assets}/Icons/done-black.svg`}
                        handleClick={async () => {
                            setIsPending(true)
                            await handleStep1Submit()
                            setIsPending(false)
                        }}
                        pending={isPending}
                    />
                </WrapperElement>
            </form>
        </>
    )
}