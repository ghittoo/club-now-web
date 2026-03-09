"use client"

import { useEffect, useState } from "react"
import Heading from "@/components/Heading/Heading"
import { getToken } from "@/utils/actions_authentication"
import { useParams } from "next/navigation"
import PriceCard from "@/components/PriceCard/PriceCard"
import stringToNumber from "@/utils/stringToNumber"
import { maximumParticipants, minimumParticipants, regex } from "@/utils/validator"
import { URLs } from "@/utils/global"
import InputTextElement from "@/components/WrapperElement/NavigationMenu/Input/InputTextElement/InputTextElement"
import InputDateElement from "@/components/WrapperElement/NavigationMenu/Input/InputDateElement/InputDateElement"
import InputTextAreaElement from "@/components/WrapperElement/NavigationMenu/Input/InputTextAreaElement/InputTextAreaElement"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import WrapperElement from "@/components/WrapperElement/WrapperElement"
import MainButtonElement from "@/components/WrapperElement/NavigationMenu/Input/ButtonElement/MainButtonElement/MainButtonElement"
import ButtonElement from "@/components/WrapperElement/NavigationMenu/Input/ButtonElement/ButtonElement"
import InputPictureBoxBlurBgElement from "@/components/WrapperElement/NavigationMenu/Input/InputPictureBoxElement/InputPictureBoxBlurBgElement/InputPictureBoxBlurBgElement"
import imageProcessor from "@/utils/ImageUploader/ImageProcessor"
import { useErrorBanner } from "@/components/AppProviders/providers/ErrorBannerProvider"
import PriceCardData, { PriceCardError } from "@/types/Account/Owner/PriceCardData"
import EventData, { EventError } from "@/types/Account/Owner/Events/EventData"
import ImageUploader from "@/utils/ImageUploader/ImageUploader"
import InputCheckboxElement from "@/components/WrapperElement/NavigationMenu/Input/InputCheckboxElement/InputCheckboxElement"
import DividerElement from "@/components/WrapperElement/NavigationMenu/DividerElement/DividerElement"
import InformationElement from "@/components/WrapperElement/NavigationMenu/InformationElement/InfomrationElement"
import sanitizeString from "@/utils/sanitizer"
import { useRouter } from "@/i18n/navigation"

// const api_postSendEvent = `${URLs.backend}/api/Club/AddEvent`
// const api_getPresignedUrl = `${URLs.backend}/api/Image/GetEventPresignedUploadUrl`
// const api_postNotifyUpload = `${URLs.backend}/api/Image/ConfirmEventImageUpload`

async function sendEvent(fields: EventData, clubId: string): Promise<void> {
    // const token = await getToken()
    // let eventId: string

    // const response = await fetch(`${api_postSendEvent}?clubId=${clubId}`, {
    //     method: 'POST',
    //     headers: { 
    //         'Content-Type': 'application/json',
    //         'Accept': 'application/json',
    //         'Authorization': token
    //     }, 
    //     body: JSON.stringify({
    //         "name": fields.name,
    //         "description": fields.description,
    //         "date": fields.date,
    //         "prices": (fields.prices.length === 0)
    //             ?   null
    //             :   fields.prices.map(item => ({
    //                     "accessType": item.entryType,
    //                     "currencyCode": item.currencyCode,
    //                     "pricePerPerson": item.pricePerPerson,
    //                     "womenDiscountPrice": (item.womenDiscount !== false) ? item.womenDiscountPrice : null,
    //                     "minParticipants": item.minParticipants,
    //                     "maxParticipants": item.maxParticipants,
    //                     "additionalInfo": item.additionalInfo.trim()
    //                 }))
    //     })
    // })

    // if (response.ok){
    //     eventId = await response.json()

    // } else {
    //     throw {errorBanner: `${await response.text()}`}
    // }

    // await new ImageUploader()
    //     .upload({
    //         image: fields.image as File, 
    //         api_getPresignedUrl: `${api_getPresignedUrl}?clubId=${clubId}`, 
    //         api_postNotifyUpload: `${api_postNotifyUpload}?clubId=${clubId}`,
    //         eventId: eventId
    //     })

    await new Promise((resolve) => setTimeout(resolve, 500))
}

export default function Page() {
    const params = useParams()
    const clubId = sanitizeString(params.clubId as string)

    const [fields, setFields] = useState<EventData>(EventData.createEmpty())
    const [errors, setErrors] = useState<EventError>(EventError.createEmpty())
    const { setErrorBannerMessage } = useErrorBanner()
    const [isPending, setIsPending] = useState<boolean>(false)
    const router = useRouter()

    useEffect(() => {
        document.title = "Add Event"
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

    async function handlePosterUpload(image: File): Promise<void> {
        try {
            const processedImage = await imageProcessor(image)

            setFields(fields => ({
                ...fields,
                image: processedImage
            }))

        } catch (error) {
            setErrorBannerMessage(error.errorBanner)
        }
    }

    async function handleSubmit(): Promise<void> {
        try {
            if (fields.image === "" || fields.name === "" || fields.date === "" || fields.description === "" || fields.prices.some(item => item.entryType === "" || item.pricePerPerson === "" || (item.womenDiscount === true && item.womenDiscountPrice === "") || item.minParticipants === "" || item.maxParticipants === "" || item.additionalInfo === "")) {
                setErrors({
                    image: (fields.image === "") ? true : false,
                    name: (fields.name === "") ? true : false,
                    date: (fields.date === "") ? true : false,
                    description: (fields.description === "") ? true : false,
                    prices: errors.prices.map((item, idx) => ({
                        entryType: (fields.prices[idx].entryType) === "" ? true : false,
                        pricePerPerson: (fields.prices[idx].pricePerPerson) === "" ? true : false,
                        womenDiscountPrice: (fields.prices[idx].womenDiscount === true && fields.prices[idx].womenDiscountPrice === "") ? true : false,
                        minParticipants: (fields.prices[idx].minParticipants) === "" ? true : false,
                        maxParticipants: (fields.prices[idx].maxParticipants) === "" ? true : false,
                        additionalInfo: (fields.prices[idx].additionalInfo) === "" ? true : false
                    }))
                })

                throw { errorBanner: "All fields must be filled out" }

            } else if (fields.prices.some(item => item.womenDiscount === true && (stringToNumber(item.womenDiscountPrice) > stringToNumber(item.pricePerPerson)))) {
                setErrors({
                    ...errors,
                    prices: errors.prices.map((item, idx) => ({
                        ...errors.prices[idx],
                        womenDiscountPrice: stringToNumber(fields.prices[idx].womenDiscountPrice) > stringToNumber(fields.prices[idx].pricePerPerson) ? true : false,
                    }))
                })

                throw { errorBanner: "The women's discount must be less than the regular price" }

            } else if (fields.prices.some(item => !regex.prices.test(item.pricePerPerson) || (item.womenDiscount === true && !regex.prices.test(item.womenDiscountPrice)))) {
                setErrors({
                    ...errors,
                    prices: errors.prices.map((item, idx) => ({
                        ...errors.prices[idx],
                        pricePerPerson: (!regex.prices.test(fields.prices[idx].pricePerPerson)) ? true : false,
                        womenDiscountPrice: (fields.prices[idx].womenDiscount === true && !regex.prices.test(fields.prices[idx].womenDiscountPrice)) ? true : false,
                    }))
                })

                throw { errorBanner: "Prices can only contain numbers and decimal separators" }

            } else if (fields.prices.some(item => !Number.isInteger(stringToNumber(item.minParticipants)))) {
                setErrors({
                    ...errors,
                    prices: errors.prices.map((item, idx) => ({
                        ...errors.prices[idx],
                        minParticipants: (!Number.isInteger(stringToNumber(fields.prices[idx].minParticipants))) ? true : false
                    }))
                })

                throw { errorBanner: "The minimum number of participants must be a whole number" }

            } else if (fields.prices.some(item => !Number.isInteger(stringToNumber(item.maxParticipants)))) {
                setErrors({
                    ...errors,
                    prices: errors.prices.map((item, idx) => ({
                        ...errors.prices[idx],
                        maxParticipants: (!Number.isInteger(stringToNumber(fields.prices[idx].maxParticipants))) ? true : false
                    }))
                })

                throw { errorBanner: "The maximum number of participants must be a whole number" }

            } else if (fields.prices.some(item => (stringToNumber(item.minParticipants) < minimumParticipants) || (stringToNumber(item.minParticipants) > maximumParticipants))) {
                setErrors({
                    ...errors,
                    prices: errors.prices.map((item, idx) => ({
                        ...errors.prices[idx],
                        minParticipants: ((stringToNumber(fields.prices[idx].minParticipants) < minimumParticipants) || (stringToNumber(fields.prices[idx].minParticipants) > maximumParticipants)) ? true : false,
                    }))
                })

                throw { errorBanner: `The minimum number of participants must be between ${minimumParticipants} and ${maximumParticipants}` }

            } else if (fields.prices.some(item => (stringToNumber(item.maxParticipants) < minimumParticipants) || (stringToNumber(item.maxParticipants) > maximumParticipants))) {
                setErrors({
                    ...errors,
                    prices: errors.prices.map((item, idx) => ({
                        ...errors.prices[idx],
                        maxParticipants: ((stringToNumber(fields.prices[idx].maxParticipants) < minimumParticipants) || (stringToNumber(fields.prices[idx].maxParticipants) > maximumParticipants)) ? true : false
                    }))
                })

                throw { errorBanner: `The maximum number of participants must be between ${minimumParticipants} and ${maximumParticipants}` }

            } else if (fields.prices.some(item => stringToNumber(item.minParticipants) > stringToNumber(item.maxParticipants))) {
                setErrors({
                    ...errors,
                    prices: errors.prices.map((item, idx) => ({
                        ...errors.prices[idx],
                        maxParticipants: (stringToNumber(fields.prices[idx].minParticipants) > stringToNumber(fields.prices[idx].maxParticipants)) ? true : false,
                    }))
                })

                throw { errorBanner: "The maximum number of participants cannot be less than the minimum number of participants" }
            }

            await sendEvent(fields, clubId)
            router.push(`/account/owner/${clubId}/events`)

        } catch (error) {
            setErrorBannerMessage(error.errorBanner)
        }
    }

    function handleAddEntryType(): void {
        setFields(fields => ({
            ...fields,
            prices: [
                ...fields.prices,
                PriceCardData.createEmpty()
            ]
        }))

        setErrors(errors => ({
            ...errors,
            prices: [
                ...errors.prices,
                PriceCardError.createEmpty()
            ]
        }))
    }

    return (
        <>
            <Heading title="Add event" path={`/account/owner/${clubId}/events`} />
            <form onSubmit={e => e.preventDefault()} >
                <WrapperElement>
                    <NavigationMenu
                        title="Event poster"
                        description="For the best results, upload the same event poster used for the Instagram Stories, or create an event poster in 9:16 format."
                    >
                        <InputPictureBoxBlurBgElement
                            picture={(fields.image instanceof Blob)
                                ? URL.createObjectURL(fields.image)
                                : fields.image
                            }
                            handleUpload={(image: File) => handlePosterUpload(image)}
                        />
                    </NavigationMenu>
                    <NavigationMenu title="Event name">
                        <InputTextElement
                            name="name"
                            placeholder="Enter the name of the event"
                            value={fields.name}
                            handleChange={handleChange}
                            error={errors.name}
                        />
                    </NavigationMenu>
                    <NavigationMenu title="Event date">
                        <InputDateElement
                            text={"Event date"}
                            name="date"
                            value={fields.date}
                            handleChange={handleChange}
                            error={errors.date}
                        />
                    </NavigationMenu>
                    <NavigationMenu
                        title="Event information"
                        description="Enter all the event information that could be useful to customers."
                    >
                        <InputTextAreaElement
                            name="description"
                            placeholder="Enter information about the event"
                            value={fields.description}
                            handleChange={handleChange}
                            error={errors.description}
                        />
                    </NavigationMenu>
                    <NavigationMenu title="Specific prices">
                        <InformationElement
                            content={
                                <>
                                    This option allows you to set specific prices for this event, if you leave it disabled the event will use the club's standard prices.<br />
                                    Entering the prices is for reference only and does not enable users to pay for entry online through Club-Now.
                                </>
                            }
                        />
                        <DividerElement />
                        <InputCheckboxElement
                            text="Set specific prices for this event"
                            handleChange={(e) => {
                                if (fields.prices.length !== 0) {
                                    setFields(fields => ({
                                        ...fields,
                                        prices: []
                                    }))
                                    setErrors(errors => ({
                                        ...errors,
                                        prices: []
                                    }))

                                } else {
                                    setFields(fields => ({
                                        ...fields,
                                        prices: [
                                            PriceCardData.createEmpty()
                                        ]
                                    }))
                                    setErrors(errors => ({
                                        ...errors,
                                        prices: [
                                            PriceCardError.createEmpty()
                                        ]
                                    }))
                                }
                            }}
                            name="specificPrices"
                            value={fields.prices.length !== 0}
                        />
                    </NavigationMenu>
                    {(fields.prices.length > 0) &&
                        <>
                            {fields.prices.map((item, idx) => (
                                <PriceCard
                                    key={idx}
                                    fields={fields}
                                    setFields={setFields}
                                    errors={errors}
                                    setErrors={setErrors}
                                    cardIdx={idx}
                                    deletable
                                />
                            ))
                            }
                            <ButtonElement
                                text="Add entry type"
                                icon={`${URLs.assets}/Icons/add-entry-type-white.svg`}
                                handleClick={handleAddEntryType}
                            />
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