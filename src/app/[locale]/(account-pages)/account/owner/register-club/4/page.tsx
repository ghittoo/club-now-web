"use client"

import Heading from "@/components/Heading/Heading"
import { useEffect, useState } from "react"
import { getToken } from "@/utils/actions_authentication"
import { maximumParticipants, minimumParticipants, regex } from "@/utils/validator"
import PriceCard from "@/components/PriceCard/PriceCard"
import stringToNumber from "@/utils/stringToNumber"
import { URLs } from "@/utils/global"
import ButtonElement from "@/components/WrapperElement/NavigationMenu/Input/ButtonElement/ButtonElement"
import MainButtonElement from "@/components/WrapperElement/NavigationMenu/Input/ButtonElement/MainButtonElement/MainButtonElement"
import WrapperElement from "@/components/WrapperElement/WrapperElement"
import SecodaryInformationElement from "@/components/WrapperElement/NavigationMenu/Input/SecodaryInformationElement/SecodaryInformationElement"
import { useErrorBanner } from "@/components/AppProviders/providers/ErrorBannerProvider"
import { useSearchParams } from "next/navigation"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import Step4Data, { Step4Error } from "@/types/Account/Owner/RegisterClub/Step4Data"
import PriceCardData, { PriceCardError } from "@/types/Account/Owner/PriceCardData"
import { useRouter } from "@/i18n/navigation"

// const api_postRegisterStep4 = `${URLs.backend}/api/Club/ClubRegistrationStep4`

async function postRegisterStep4(fields, clubId: string): Promise<void> {
    // const token = await getToken()

    // const response = await fetch(`${api_postRegisterStep4}?clubId=${clubId}`, {
    //     method: 'POST',
    //     headers: { 
    //         'Content-Type': 'application/json',
    //         'Authorization': token
    //     }, 
    //     body: JSON.stringify(
    //         fields.prices.map(item => ({
    //             "accessType": item.entryType,
    //             "currencyCode": item.currencyCode,
    //             "pricePerPerson": item.pricePerPerson,
    //             "womenDiscountPrice": (item.womenDiscount) ? item.womenDiscountPrice : null,
    //             "minParticipants": item.minParticipants,
    //             "maxParticipants": item.maxParticipants,
    //             "additionalInfo": item.additionalInfo.trim()
    //         }))
    //     )
    // })

    // if (response.ok){
    //     return

    // } else {
    //     throw {errorBanner: `${await response.text()}`}
    // }

    await new Promise((resolve) => setTimeout(resolve, 500))
}

export default function Step4() {
    const [fields, setFields] = useState<Step4Data>(Step4Data.createEmpty())
    const [errors, setErrors] = useState<Step4Error>(Step4Error.createEmpty())
    const { setErrorBannerMessage } = useErrorBanner()
    const [isPending, setIsPending] = useState<boolean>(false)
    const router = useRouter()

    const params = useSearchParams()
    const clubId = params.get('clubId')

    useEffect(() => {
        document.title = "Step 4 - Registration"
    }, [])

    async function handleSubmit(): Promise<void> {
        try {
            if (fields.prices.some(item => item.entryType === "" || item.pricePerPerson === "" || (item.womenDiscount === true && item.womenDiscountPrice === "") || item.minParticipants === "" || item.maxParticipants === "" || item.additionalInfo === "")) {
                setErrors({
                    ...errors,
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

            await postRegisterStep4(fields, clubId)
            router.push(`/account/owner/register-club/5?clubId=${clubId}`)

        } catch (error) {
            setErrorBannerMessage(error.errorBanner)
        }
    }

    function handleAddEntryType(): void {
        setFields(fields => ({
            prices: [...fields.prices, PriceCardData.createEmpty()]
        }))

        setErrors(errors => ({
            prices: [...errors.prices, PriceCardError.createEmpty()]
        }))
    }

    return (
        <>
            <Heading title="Prices" path="/account/owner/" />
            <form onSubmit={e => e.preventDefault()} >
                <WrapperElement>
                    <NavigationMenu>
                        <SecodaryInformationElement
                            title="Prices and entry types"
                            description="Entering the prices is for reference only and does not enable users to pay for entry online through Club-Now."
                        />
                    </NavigationMenu>
                    <PriceCard
                        fields={fields}
                        setFields={setFields}
                        errors={errors}
                        setErrors={setErrors}
                        cardIdx={0}
                    />
                    {fields.prices.length > 1 &&
                        fields.prices.slice(1).map((item, idx) => (
                            <PriceCard
                                key={idx + 1}
                                fields={fields}
                                setFields={setFields}
                                errors={errors}
                                setErrors={setErrors}
                                cardIdx={idx + 1}
                                deletable
                            />
                        ))
                    }
                    <ButtonElement
                        text="Add entry type"
                        icon={`${URLs.assets}/Icons/add-entry-type-white.svg`}
                        handleClick={handleAddEntryType}
                    />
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