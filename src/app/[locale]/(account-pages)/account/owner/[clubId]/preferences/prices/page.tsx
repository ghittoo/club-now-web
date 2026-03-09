"use client"

import { useEffect, useState } from "react"
import Heading from "@/components/Heading/Heading"
import { getToken } from "@/utils/actions_authentication"
import { useParams } from "next/navigation"
import PriceCard from "@/components/PriceCard/PriceCard"
import stringToNumber from "@/utils/stringToNumber"
import { maximumParticipants, minimumParticipants, regex } from "@/utils/validator"
import { URLs } from "@/utils/global"
import WrapperElement from "@/components/WrapperElement/WrapperElement"
import MainButtonElement from "@/components/WrapperElement/NavigationMenu/Input/ButtonElement/MainButtonElement/MainButtonElement"
import ButtonElement from "@/components/WrapperElement/NavigationMenu/Input/ButtonElement/ButtonElement"
import SecodaryInformationElement from "@/components/WrapperElement/NavigationMenu/Input/SecodaryInformationElement/SecodaryInformationElement"
import { useErrorBanner } from "@/components/AppProviders/providers/ErrorBannerProvider"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import PricesPreferences, { PricesPreferencesError } from "@/types/Account/Owner/Preferences/PricesPreferences"
import PriceCardData, { PriceCardError } from "@/types/Account/Owner/PriceCardData"
import sanitizeString from "@/utils/sanitizer"
import { useRouter } from "@/i18n/navigation"

// const api_getPrices = `${URLs.backend}/api/Club/ClubPrices`
// const api_postSendPrices = `${URLs.backend}/api/Club/ModifyClubPrices`

async function getPrices(clubId: string) {
    // const token = await getToken()

    const response = await fetch(`${URLs.frontend}/Mock/Owner/Club/${clubId}/prices.json`, {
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

async function postSendPrices(fields: PricesPreferences, clubId: string): Promise<void> {
    // const token = await getToken()

    // const response = await fetch(`${api_postSendPrices}?clubId=${clubId}`, {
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
    //             "womenDiscountPrice": (item.womenDiscount !== false) ? item.womenDiscountPrice : null,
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

export default function Page() {
    const params = useParams()
    const clubId = sanitizeString(params.clubId as string)

    const [fields, setFields] = useState<PricesPreferences>(PricesPreferences.createEmpty())
    const [errors, setErrors] = useState<PricesPreferencesError>(PricesPreferencesError.createEmpty())
    const { setErrorBannerMessage } = useErrorBanner()
    const [isPending, setIsPending] = useState<boolean>(false)
    const router = useRouter()

    useEffect(() => {
        (async () => {
            await loadInPage()
        })()

        document.title = "Edit prices"
    }, [])

    async function loadInPage(): Promise<void> {
        const response = await getPrices(clubId)

        setFields({
            prices: response.map(item => ({
                entryType: item.accessType,
                currencyCode: item.currencyCode, //currency impostata di default
                pricePerPerson: String(item.pricePerPerson),
                womenDiscount: (item.womenDiscountPrice !== null) ? true : false,
                womenDiscountPrice: (item.womenDiscountPrice !== null) ? String(item.womenDiscountPrice) : "",
                minParticipants: String(item.minParticipants),
                maxParticipants: String(item.maxParticipants),
                additionalInfo: item.additionalInfo
            })
            )
        })
        setErrors({ prices: response.map(() => PriceCardError.createEmpty()) })
    }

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

            await postSendPrices(fields, clubId)
            router.push(`/account/owner/${clubId}/preferences`)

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
            <Heading title="Edit prices" path={`/account/owner/${clubId}/preferences`} />
            <form onSubmit={e => e.preventDefault()}>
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