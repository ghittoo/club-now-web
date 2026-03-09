"use client"

import style from "./page.module.css"
import Heading from "@/components/Heading/Heading"
import WrapperElement from "@/components/WrapperElement/WrapperElement"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import InputTextElement from "@/components/WrapperElement/NavigationMenu/Input/InputTextElement/InputTextElement"
import DividerElement from "@/components/WrapperElement/NavigationMenu/DividerElement/DividerElement"
import InputTextAreaElement from "@/components/WrapperElement/NavigationMenu/Input/InputTextAreaElement/InputTextAreaElement"
import { useState } from "react"
import AddClubData, { AddClubError } from "@/types/Account/User/AddClubData"
import { termsOfServicePage, URLs } from "@/utils/global"
import MainButtonElement from "@/components/WrapperElement/NavigationMenu/Input/ButtonElement/MainButtonElement/MainButtonElement"
import { useErrorBanner } from "@/components/AppProviders/providers/ErrorBannerProvider"
import { useRouter } from "@/i18n/navigation"
import { getToken } from "@/utils/actions_authentication"
import ImageUploader from "@/utils/ImageUploader/ImageUploader"
import imageProcessor from "@/utils/ImageUploader/ImageProcessor"
import InputPictureBoxBlurBgElement from "@/components/WrapperElement/NavigationMenu/Input/InputPictureBoxElement/InputPictureBoxBlurBgElement/InputPictureBoxBlurBgElement"
import { useInfoBanner } from "@/components/AppProviders/providers/InfoBannerProvider"
import { Link } from "@/i18n/navigation"

// const api_addGhostClub = `${URLs.backend}/api/Club/GhostClubRegistration`
// const api_getPresignedUrl = `${URLs.backend}/api/Image/GetClubPresignedUploadUrl`
// const api_notifyUpload = `${URLs.backend}/api/Image/ConfirmClubImageUpload`

async function fecthAddGhostClub(fields: AddClubData): Promise<void> {
    // const token = await getToken()

    // const response = await fetch(api_addGhostClub, {
    //     method: 'POST',
    //     headers: { 
    //         'Content-Type': 'application/json',
    //         'Accept': 'application/json',
    //         'Authorization': token,
    //     }, 
    //     body: JSON.stringify({
    //         "name": fields.name,
    //         "country": fields.country,
    //         "city": fields.city,
    //         "area": (fields.area === "") ? null : fields.area,
    //         "street": fields.street,
    //         "streetNumber": fields.streetNumber,
    //         "maps": {
    //             "appleMapsUrl": (fields.maps.appleMapsUrl === "") ? null : fields.maps.appleMapsUrl,
    //             "googleMapsUrl": fields.maps.googleMapsUrl,
    //         },
    //         "description": fields.description,
    //     })
    // })

    // if (!response.ok){
    //     throw {errorBanner: `${await response.text()}`}
    // }

    // if (fields.image !== ""){
    //     const clubId = await response.json() as string

    //     await new ImageUploader()
    //         .upload({
    //             image: fields.image as File, 
    //             api_getPresignedUrl: `${api_getPresignedUrl}?clubId=${clubId}`,
    //             api_postNotifyUpload: `${api_notifyUpload}?clubId=${clubId}`,
    //             position: 0,
    //         })
    // }

    await new Promise((resolve) => setTimeout(resolve, 500))
}

export default function Page() {
    const [fields, setFields] = useState<AddClubData>(AddClubData.createEmpty())
    const [errors, setErrors] = useState<AddClubError>(AddClubError.createEmpty())
    const { setErrorBannerMessage } = useErrorBanner()
    const { setInfoBannerMessage } = useInfoBanner()
    const [isPending, setIsPending] = useState<boolean>(false)
    const router = useRouter()

    function handleChange(e) {
        if (e.target.name === "googleMapsUrl" || e.target.name === "appleMapsUrl") {
            setFields(fields => (
                {
                    ...fields,
                    maps: {
                        ...fields.maps,
                        [e.target.name]: e.target.value,
                    },
                }
            ))

        } else {
            setFields(fields => (
                {
                    ...fields,
                    [e.target.name]: e.target.value
                }
            ))
        }
    }

    async function handleUpload(image: File): Promise<void> {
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

    async function handleAddGhostClub(): Promise<void> {
        try {
            let fieldErrors = { ...errors }

            if (fields.name === "" || fields.country === "" || fields.city === "" || fields.street === "" || fields.streetNumber === "" || fields.maps.googleMapsUrl === "" || fields.description === "") {
                throw {
                    errors: fieldErrors,
                    errorBanner: "All fields must be filled out"
                }
            }

            await fecthAddGhostClub(fields)
            setInfoBannerMessage("We received your request, we will process it as soon as possible.")

            router.push("/account/user")

        } catch (error) {
            setErrors(error.errors ?? AddClubError.createEmpty())
            setErrorBannerMessage(error.errorBanner)
        }
    }

    return (
        <>
            <Heading title="Add a club" path="/account/user" />
            <WrapperElement>
                <NavigationMenu
                    title="Photo (optional)"
                    description={
                        <>
                            Only upload photos for which you own full copyright or explicit usage rights.<br />
                            Do not upload photos you do not fully own or have permission to use. You can still register a club without uploading any photo.<br />
                            By uploading, you confirm that you have the legal right to use and share the photo, and you accept responsibility for any copyright violations. Conditions from our <Link href={termsOfServicePage}><span className={style.terms}>Terms and Conditions</span></Link> apply.
                        </>
                    }
                >
                    <InputPictureBoxBlurBgElement
                        picture={(fields.image instanceof Blob)
                            ? URL.createObjectURL(fields.image)
                            : fields.image
                        }
                        handleUpload={(image: File) => handleUpload(image)}
                    />
                </NavigationMenu>
                <NavigationMenu title="Name">
                    <InputTextElement
                        name="name"
                        placeholder="Enter the club name"
                        handleChange={e => handleChange(e)}
                        value={fields.name}
                        error={errors.name}
                    />
                </NavigationMenu>
                <NavigationMenu title="Address">
                    <InputTextElement
                        name="country"
                        placeholder="Enter the country"
                        handleChange={e => handleChange(e)}
                        value={fields.country}
                        error={errors.country}
                    />
                    <DividerElement />
                    <InputTextElement
                        name="city"
                        placeholder="Enter the city"
                        handleChange={e => handleChange(e)}
                        value={fields.city}
                        error={errors.city}
                    />
                    <DividerElement />
                    <InputTextElement
                        name="area"
                        placeholder="Enter the area (optional)"
                        handleChange={e => handleChange(e)}
                        value={fields.area}
                    />
                    <DividerElement />
                    <InputTextElement
                        name="street"
                        placeholder="Enter the street"
                        handleChange={e => handleChange(e)}
                        value={fields.street}
                        error={errors.street}
                    />
                    <DividerElement />
                    <InputTextElement
                        name="streetNumber"
                        placeholder="Enter the street number"
                        handleChange={e => handleChange(e)}
                        value={fields.streetNumber}
                        error={errors.streetNumber}
                    />
                </NavigationMenu>
                <NavigationMenu title="Maps">
                    <InputTextElement
                        name="googleMapsUrl"
                        placeholder="Enter the club's Google Maps link"
                        handleChange={e => handleChange(e)}
                        value={fields.maps.googleMapsUrl}
                        error={errors.maps.googleMapsUrl}
                    />
                    <DividerElement />
                    <InputTextElement
                        name="appleMapsUrl"
                        placeholder="Enter the club's Apple Maps link (Optional)"
                        value={fields.maps.appleMapsUrl}
                        handleChange={e => handleChange(e)}
                    />
                </NavigationMenu>
                <NavigationMenu
                    title="Description"
                    description="In this field, you can enter the description of the club and provide useful information for all customers."
                >
                    <InputTextAreaElement
                        name="description"
                        placeholder="Enter the description"
                        handleChange={e => handleChange(e)}
                        value={fields.description}
                        error={errors.description}
                    />
                </NavigationMenu>
                <MainButtonElement
                    text="Add club"
                    icon={`${URLs.assets}/Icons/add-black.svg`}
                    handleClick={async () => {
                        setIsPending(true)
                        await handleAddGhostClub()
                        setIsPending(false)
                    }}
                    pending={isPending}
                />
            </WrapperElement>
        </>
    )
}