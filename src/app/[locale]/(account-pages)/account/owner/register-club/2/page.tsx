"use client"

import Heading from "@/components/Heading/Heading"
import { Fragment, useEffect, useState } from "react"
import { getToken } from "@/utils/actions_authentication"
import { serviceMap, services } from "@/utils/categoricalData/services"
import Hours from "@/components/Hours/Hours"
import { URLs } from "@/utils/global"
import WrapperElement from "@/components/WrapperElement/WrapperElement"
import InputTextElement from "@/components/WrapperElement/NavigationMenu/Input/InputTextElement/InputTextElement"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import InputCheckboxElement from "@/components/WrapperElement/NavigationMenu/Input/InputCheckboxElement/InputCheckboxElement"
import MainButtonElement from "@/components/WrapperElement/NavigationMenu/Input/ButtonElement/MainButtonElement/MainButtonElement"
import DividerElement from "@/components/WrapperElement/NavigationMenu/DividerElement/DividerElement"
import { useErrorBanner } from "@/components/AppProviders/providers/ErrorBannerProvider"
import { useSearchParams } from "next/navigation"
import InputDateElement from "@/components/WrapperElement/NavigationMenu/Input/InputDateElement/InputDateElement"
import Step2Data, { Step2Error } from "@/types/Account/Owner/RegisterClub/Step2Data"
import { useRouter } from "@/i18n/navigation"

// const api_postRegisterStep2 = `${URLs.backend}/api/Club/ClubRegistrationStep2`

async function postRegisterStep2(fields: Step2Data, clubId: string): Promise<void> {
    // try {
    //     const token = await getToken()

    //     const response = await fetch(`${api_postRegisterStep2}?clubId=${clubId}`, {
    //         method: 'POST',
    //         headers: { 
    //             'Content-Type': 'application/json',
    //             'Authorization': token
    //         }, 
    //         body: JSON.stringify({
    //             "hours": fields.hours.filter(item => item.selected === true).map(item => ({
    //                 "day": item.day,
    //                 "opening": item.opening,
    //                 "closure": item.closure
    //             })),
    //             "season": {
    //                 "seasonId": fields.season.seasonId,
    //                 "opening": (fields.season.seasonId === 2) ? null : fields.season.opening,
    //                 "closure": (fields.season.seasonId === 2) ? null : fields.season.closure
    //             },
    //             "services": fields.services,
    //             "maps": fields.maps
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

export default function Step2() {
    const [fields, setFields] = useState<Step2Data>(Step2Data.createEmpty())
    const [errors, setErrors] = useState<Step2Error>(Step2Error.createEmpty())
    const { setErrorBannerMessage } = useErrorBanner()
    const [isPending, setIsPending] = useState<boolean>(false)
    const router = useRouter()

    const params = useSearchParams()
    const clubId = params.get('clubId')

    useEffect(() => {
        document.title = "Step 2 - Registration"
    }, [])

    function handleChange(e): void {
        if (e.target.name === "0" || e.target.name === "1" || e.target.name === "2") {
            setFields(fields => ({
                ...fields,
                season: {
                    ...fields.season,
                    seasonId: Number(e.target.name)
                }
            }))

            if (errors.season[e.target.name] === true) {
                setErrors(errors => ({
                    ...errors,
                    season: {
                        ...errors.season,
                        seasonId: false
                    }
                }))
            }

        } else if (e.target.name === "opening" || e.target.name === "closure") {
            setFields(fields => ({
                ...fields,
                season: {
                    ...fields.season,
                    [e.target.name]: e.target.value
                }
            }))

            if (errors.season[e.target.name] === true) {
                setErrors(errors => ({
                    ...errors,
                    season: {
                        ...errors.season,
                        [e.target.name]: false
                    }
                }))
            }

        } else if (serviceMap.has(e.target.name)) {
            setFields(fields => {
                const services = fields.services
                const serviceId = e.target.name

                const newServices = services.includes(serviceId)
                    ? services.filter(item => item !== serviceId)
                    : [...services, serviceId]

                return {
                    ...fields,
                    services: newServices
                }
            })

            if (errors.services === true) {
                setErrors(errors => ({
                    ...errors,
                    services: false
                }))
            }

        } else if (e.target.name === "googleMapsUrl" || e.target.name === "appleMapsUrl") {
            setFields(fields => ({
                ...fields,
                maps: {
                    ...fields.maps,
                    [e.target.name]: e.target.value
                }
            }))

            if (e.target.name === "googleMapsUrl" && errors.maps.googleMapsUrl === true) {
                setErrors(errors => ({
                    ...errors,
                    maps: {
                        ...errors.maps,
                        [e.target.name]: false
                    }
                }))
            }
        }
    }

    async function handleSubmit(): Promise<void> {
        try {
            let fieldErrors = { ...errors }

            if ((fields.hours.every(item => item.selected === false)) || fields.services.length === 0 || fields.maps.googleMapsUrl === "") {

                if (fields.hours.every(item => item.selected === false))
                    fieldErrors = { ...fieldErrors, hours: true }
                if (fields.services.length === 0)
                    fieldErrors = { ...fieldErrors, services: true }

                throw {
                    errors: fieldErrors,
                    errorBanner: "All fields must be filled out"
                }

            } else if (new Date(fields.season.opening) > new Date(fields.season.closure)) {
                throw {
                    errors: {
                        ...fieldErrors,
                        season: {
                            ...fieldErrors.season,
                            opening: true
                        }
                    },
                    errorBanner: "The opening date can not be greater than the closure date"
                }

            } else if (fields.services.length < 5) {
                throw {
                    errors: { ...fieldErrors, services: true },
                    errorBanner: "You must select at least 5 services that the club offers to customers"
                }

            }

            await postRegisterStep2(fields, clubId)
            router.push(`/account/owner/register-club/3?clubId=${clubId}`)

        } catch (error) {
            setErrors(error.errors ?? Step2Error.createEmpty())
            setErrorBannerMessage(error.errorBanner)
        }
    }

    return (
        <>
            <Heading title="Club details" path="/account/owner/" />
            <form onSubmit={e => e.preventDefault()}>
                <WrapperElement>
                    <NavigationMenu title="Opening season">
                        <InputCheckboxElement
                            text="Summer"
                            handleChange={e => handleChange(e)}
                            name={"0"}
                            value={fields.season.seasonId === 0}
                            error={errors.season.seasonId && true}
                        />
                        <DividerElement />
                        <InputCheckboxElement
                            text="Winter"
                            handleChange={e => handleChange(e)}
                            name={"1"}
                            value={fields.season.seasonId === 1}
                            error={errors.season.seasonId && true}
                        />
                        <DividerElement />
                        <InputCheckboxElement
                            text="Year-round"
                            handleChange={e => handleChange(e)}
                            name={"2"}
                            value={fields.season.seasonId === 2}
                            error={errors.season.seasonId && true}
                        />
                    </NavigationMenu>
                    {(fields.season.seasonId !== 2) &&
                        <NavigationMenu
                            description="Select the club’s opening season and specify its opening and closure dates. You can modify these dates at any time in the club’s settings."
                        >
                            <InputDateElement
                                text={"Opening"}
                                name={"opening"}
                                handleChange={e => handleChange(e)}
                                value={fields.season.opening}
                                error={errors.season.opening && true}
                            />
                            <DividerElement />
                            <InputDateElement
                                text={"Closure"}
                                name={"closure"}
                                handleChange={e => handleChange(e)}
                                value={fields.season.closure}
                                error={errors.season.closure && true}
                            />
                        </NavigationMenu>
                    }
                    <NavigationMenu title="Opening hours">
                        <Hours
                            fields={fields}
                            setFields={setFields}
                            errors={errors}
                            setErrors={setErrors}
                        />
                    </NavigationMenu>
                    <NavigationMenu
                        title="Services"
                        description="Select at least 5 services that the club offers to customers."
                    >
                        {
                            services.map((service, idx) =>
                                <Fragment key={service.id}>
                                    <InputCheckboxElement
                                        text={service.name}
                                        handleChange={e => handleChange(e)}
                                        name={service.id}
                                        error={errors.services && true}
                                    />
                                    {(idx !== services.length - 1) &&
                                        <DividerElement />
                                    }
                                </Fragment>
                            )
                        }
                    </NavigationMenu>
                    <NavigationMenu title="Maps">
                        <InputTextElement
                            name="googleMapsUrl"
                            placeholder="Enter the club's Google Maps link"
                            handleChange={e => handleChange(e)}
                            error={errors.maps.googleMapsUrl && true}
                        />
                        <DividerElement />
                        <InputTextElement
                            name="appleMapsUrl"
                            placeholder="Enter the club's Apple Maps link (Optional)"
                            handleChange={e => handleChange(e)}
                        />
                    </NavigationMenu>
                    <MainButtonElement
                        text="Proceed with registration"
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