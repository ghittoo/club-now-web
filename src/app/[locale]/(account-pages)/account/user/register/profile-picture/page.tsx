"use client"

import { useEffect, useState } from "react"
import HeadingNoNavigation from "@/components/HeadingNoNavigation/HeadingNoNavigation"
import { useRouter } from "@/i18n/navigation"
import { URLs } from "@/utils/global"
import InputPictureElement from "@/components/WrapperElement/NavigationMenu/Input/InputPictureElement/InputPictureElement"
import WrapperElement from "@/components/WrapperElement/WrapperElement"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import ButtonElement from "@/components/WrapperElement/NavigationMenu/Input/ButtonElement/ButtonElement"
import ProfilePictureElement from "@/components/WrapperElement/NavigationMenu/ProfilePictureElement/ProfilePictureElement"
import { useErrorBanner } from "@/components/AppProviders/providers/ErrorBannerProvider"
import ProfilePictureData from "@/types/Account/User/ProfilePictureData"
import ImageUploader from "@/utils/ImageUploader/ImageUploader"

// const api_getPresignedUrl = `${URLs.backend}/api/Image/GetUserPresignedUploadUrl`
// const api_postNotifyUpload = `${URLs.backend}/api/Image/ConfirmUserImageUpload`

export default function Page() {
    const [picture, setPicture] = useState<ProfilePictureData>(ProfilePictureData.createEmpty())
    const { setErrorBannerMessage } = useErrorBanner()
    const router = useRouter()

    useEffect(() => {
        document.title = "Profile picture"
    }, [])

    async function handleSubmit(picture: File): Promise<void> {
        try {
            // let processedImage = await new ImageUploader()
            //     .upload({
            //         image: picture,
            //         api_getPresignedUrl: api_getPresignedUrl,
            //         api_postNotifyUpload: api_postNotifyUpload,
            //     })

            const pictureUrl = URL.createObjectURL(picture)
            setPicture({ ...picture, pictureUrl: pictureUrl })

            router.push("/account/user")

        } catch (error) {
            setErrorBannerMessage(error.errorBanner)
        }
    }

    function handleUploadLater(): void {
        router.push("/account/user")
    }

    return (
        <>
            <HeadingNoNavigation title="Profile picture" />
            <WrapperElement>
                <ProfilePictureElement
                    picture={(picture.pictureUrl)
                        ? picture.pictureUrl
                        : `${URLs.assets}/Placeholders/registration-user-picture-placeholder.jpg`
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
                    <ButtonElement
                        text="Upload later"
                        icon={`${URLs.assets}/Icons/skip-step-white.svg`}
                        handleClick={handleUploadLater}
                    />
                </NavigationMenu>
            </WrapperElement>
        </>
    )
}