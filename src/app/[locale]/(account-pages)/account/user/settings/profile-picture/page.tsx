"use client"

import { useEffect, useState } from "react"
import { getToken } from "@/utils/actions_authentication"
import Heading from "@/components/Heading/Heading"
import { URLs } from "@/utils/global"
import InputPictureElement from "@/components/WrapperElement/NavigationMenu/Input/InputPictureElement/InputPictureElement"
import RedButtonElement from "@/components/WrapperElement/NavigationMenu/Input/ButtonElement/RedButtonElement/RedButtonElement"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import WrapperElement from "@/components/WrapperElement/WrapperElement"
import ProfilePictureElement from "@/components/WrapperElement/NavigationMenu/ProfilePictureElement/ProfilePictureElement"
import { useErrorBanner } from "@/components/AppProviders/providers/ErrorBannerProvider"
import ProfilePictureData from "@/types/Account/User/ProfilePictureData"
import ImageUploader from "@/utils/ImageUploader/ImageUploader"

// const api_getPicture = `${URLs.backend}/api/Image/GetUserImage`
// const api_getPresignedUrl = `${URLs.backend}/api/Image/GetUserPresignedUploadUrl`
// const api_postNotifyUpload = `${URLs.backend}/api/Image/ConfirmUserImageUpload`
// const api_deletePicture = `${URLs.backend}/api/Image/DeleteUserImage`

async function getPicture(): Promise<ProfilePictureData> {
    // const token = await getToken()

    // const response = await fetch(api_getPicture, {
    //     method: 'GET',
    //     headers: {
    //         'Accept': 'application/json',
    //         'Authorization': token
    //     }
    // })

    const response = await fetch(`${URLs.frontend}/Mock/User/profilePicture.json`, {
        method: 'GET',
        headers: {
            'Accept': 'application/json',
        }
    })


    if (response.status === 204) {
        return null

    } else if (response.ok) {
        return { ...ProfilePictureData.createEmpty(), pictureUrl: await response.json() }

    } else {
        throw { errorBanner: `${await response.text()}` }
    }
}

async function deletePicture(): Promise<void> {
    // const token = await getToken()

    // const response = await fetch(api_deletePicture, {
    //     method: 'DELETE',
    //     headers: { 
    //         'Authorization': token
    //     }
    // })

    // if (response.ok){
    //     return

    // } else {
    //     throw {errorBanner: `${await response.text()}`}
    // }

    await new Promise((resolve) => setTimeout(resolve, 500))
}

export default function Page() {
    const [picture, setPicture] = useState<ProfilePictureData>(ProfilePictureData.createEmpty())
    const [isPending, setIsPending] = useState<boolean>(false)
    const { setErrorBannerMessage } = useErrorBanner()

    useEffect(() => {
        (async () => {
            await loadInPage()
        })()

        document.title = "Profile picture"
    }, [])

    async function loadInPage(): Promise<void> {
        const response = await getPicture()

        if (response) {
            setPicture(response)
        }
    }

    async function handleSubmit(picture: File): Promise<void> {
        try {
            // let processedImage = await new ImageUploader()
            //     .upload({
            //         image: picture,
            //         api_getPresignedUrl: api_getPresignedUrl,
            //         api_postNotifyUpload: api_postNotifyUpload,
            //     })

            // const pictureUrl = URL.createObjectURL(processedImage)
            const pictureUrl = URL.createObjectURL(picture)
            setPicture({ ...picture, pictureUrl: pictureUrl })

        } catch (error) {
            setErrorBannerMessage(error.errorBanner)
        }
    }

    async function handleDelete(): Promise<void> {
        try {
            await deletePicture()
            setPicture({ ...picture, pictureUrl: "" })

        } catch (error) {
            setErrorBannerMessage(error.errorBanner)
        }
    }

    return (
        <>
            <Heading title="Profile picture" path="/account/user/settings" />
            <WrapperElement>
                <ProfilePictureElement
                    picture={(picture.pictureUrl)
                        ? picture.pictureUrl
                        : `${URLs.assets}/Placeholders/default-user-picture-placeholder.png`
                    }
                />
                <NavigationMenu>
                    <InputPictureElement
                        text="Upload picture"
                        icon={`${URLs.assets}/Icons/profile-picture-white.svg`}
                        handleSubmit={handleSubmit}
                        tailoredStyle={{ backgroundColor: "var(--blue)" }}
                    />
                </NavigationMenu>
                <NavigationMenu>
                    <RedButtonElement
                        text="Delete picture"
                        icon={`${URLs.assets}/Icons/delete-red.svg`}
                        handleClick={async () => {
                            setIsPending(true)
                            await handleDelete()
                            setIsPending(false)
                        }}
                        disabled={!picture}
                        pending={isPending}
                    />
                </NavigationMenu>
            </WrapperElement>
        </>
    )
}