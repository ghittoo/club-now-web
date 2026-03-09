"use client"

import { useEffect, useRef, useState } from "react"
import Heading from "@/components/Heading/Heading"
import { getToken } from "@/utils/actions_authentication"
import { maximumClubPictures, minimumClubPictures } from "@/utils/validator"
import { URLs } from "@/utils/global"
import WrapperElement from "@/components/WrapperElement/WrapperElement"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import InputPictureBoxElement from "@/components/WrapperElement/NavigationMenu/Input/InputPictureBoxElement/InputPictureBoxElement"
import SecodaryInformationElement from "@/components/WrapperElement/NavigationMenu/Input/SecodaryInformationElement/SecodaryInformationElement"
import InputPictureElement from "@/components/WrapperElement/NavigationMenu/Input/InputPictureElement/InputPictureElement"
import { useErrorBanner } from "@/components/AppProviders/providers/ErrorBannerProvider"
import ImageUploader from "@/utils/ImageUploader/ImageUploader"
import { useParams } from "next/navigation"
import sanitizeString from "@/utils/sanitizer"

// const api_getPictures = `${URLs.backend}/api/Image/GetClubImages`
// const api_getPresignedUrl = `${URLs.backend}/api/Image/GetClubPresignedUploadUrl`
// const api_postNotifyUpload = `${URLs.backend}/api/Image/ConfirmClubImageUpload`
// const api_deletePicture = `${URLs.backend}/api/Image/DeleteClubImage`

async function getPictures(clubId: string): Promise<Array<string | null>> {
    // const token = await getToken()

    const response = await fetch(`${URLs.frontend}/Mock/Owner/Club/${clubId}/photos.json`, {
        method: 'GET',
        headers: {
            'Accept': 'application/json',
            // 'Authorization': token
        }
    })

    if (response.ok) {
        return await response.json() as Promise<Array<string | null>>

    } else {
        throw { errorBanner: `${await response.text()}` }
    }
}

async function deletePicture(position: number, clubId: string): Promise<void> {
    // try {
    //     const token = await getToken()

    //     const response = await fetch(`${api_deletePicture}?clubId=${clubId}`, {
    //         method: 'DELETE',
    //         headers: {
    //             'Content-Type': 'application/json',
    //             'Authorization': token
    //         },
    //         body: JSON.stringify(position)
    //     })

    //     if (response.ok) {
    //         return

    //     } else {
    //         throw { errorBanner: `${await response.text()}` }
    //     }

    // } catch (error) {
    //     throw error
    // }

    await new Promise((resolve) => setTimeout(resolve, 500))
}

export default function Page() {
    const params = useParams()
    const clubId = sanitizeString(params.clubId as string)

    const [pictures, setPictures] = useState<Array<string | null>>([
        null,
        null,
        null,
        null
    ])
    const { setErrorBannerMessage } = useErrorBanner()
    const isDeleting = useRef(false) //usato per evitare race condition quando si eliminano le foto, con la struttura attuale ci sono problemi legati agli indici se faccio più eliminazioni contemporaneamente, ad esempio se provo ad eliminare la 6 e la 7 una dopo l'altra, la 6 viene eliminata correttamente ma dopo viene eliminata la 8 (è la nuova 7 dopo tutti gli shift)

    useEffect(() => {
        (async () => {
            await loadInPage()
        })()

        document.title = "Edit pictures";
    }, []);

    async function loadInPage(): Promise<void> {
        const response = await getPictures(clubId)
        setPictures(response)
    }

    async function handleUpload(picture: File, position: number): Promise<void> {
        try {
            if (pictures.length >= maximumClubPictures) {
                throw { errorBanner: "It is not possible to upload more than 20 photos per club" }
            }

            // let processedImage = await new ImageUploader()
            //     .upload({
            //         image: picture,
            //         api_getPresignedUrl: `${api_getPresignedUrl}?clubId=${clubId}`,
            //         api_postNotifyUpload: `${api_postNotifyUpload}?clubId=${clubId}`,
            //         position: position
            //     })

            const newPictureUrl = URL.createObjectURL(picture)

            if (pictures.length >= position) {
                setPictures(pictures => {
                    let temp = [...pictures]
                    temp[position] = newPictureUrl
                    return temp
                })

            } else {
                setPictures(pictures => [...pictures, newPictureUrl])
            }

        } catch (error) {
            setErrorBannerMessage(error.errorBanner)
        }
    }

    async function handleDelete(position: number): Promise<void> {
        if (isDeleting.current) {
            setErrorBannerMessage("You can only delete one photo at a time")
            return
        }

        try {
            if (position < minimumClubPictures) // controllo inutile in realtà, le foto con posizione < 4 già non hanno il bottone delete
                throw { errorBanner: "It is not possible to delete the first 4 photos" }

            isDeleting.current = true
            await deletePicture(position, clubId)

            setPictures(pictures => {
                let temp = [...pictures]
                temp.splice(position, 1) // rimuove direttamente sull'array stesso l'immagine
                return temp
            })

        } catch (error) {
            setErrorBannerMessage(error.errorBanner)

        } finally {
            isDeleting.current = false
        }
    }

    return (
        <>
            <Heading title="Edit photos" path={`/account/owner/${clubId}/preferences`} />
            <form onSubmit={e => e.preventDefault()}>
                <WrapperElement>
                    <NavigationMenu
                        title="Main photo"
                        description="The club's main photo, will be the one displayed on the homepage and the one users will see most often."
                    >
                        <InputPictureBoxElement
                            picture={pictures[0]}
                            handleUpload={(picture: File) => handleUpload(picture, 0)}
                        />
                    </NavigationMenu>
                    <NavigationMenu>
                        <SecodaryInformationElement
                            title="Secondary photos"
                            description="Upload secondary photos of the club, You can upload from a minimum of 3 photos to a maximum of 20."
                        />
                    </NavigationMenu>
                    <NavigationMenu title="Picture 2">
                        <InputPictureBoxElement
                            picture={pictures[1]}
                            handleUpload={(picture: File) => handleUpload(picture, 1)}
                        />
                    </NavigationMenu>
                    <NavigationMenu title="Picture 3">
                        <InputPictureBoxElement
                            picture={pictures[2]}
                            handleUpload={(picture: File) => handleUpload(picture, 2)}
                        />
                    </NavigationMenu>
                    <NavigationMenu title="Picture 4">
                        <InputPictureBoxElement
                            picture={pictures[3]}
                            handleUpload={(picture: File) => handleUpload(picture, 3)}
                        />
                    </NavigationMenu>
                    {(pictures.length > minimumClubPictures) &&
                        pictures.slice(minimumClubPictures).map((_, idx) => (
                            <NavigationMenu
                                key={minimumClubPictures + idx}
                                title={`Picture ${minimumClubPictures + idx + 1}`}
                            >
                                <InputPictureBoxElement
                                    picture={pictures[minimumClubPictures + idx]}
                                    handleUpload={(picture: File) => handleUpload(picture, minimumClubPictures + idx)}
                                    handleDelete={() => handleDelete(minimumClubPictures + idx)}
                                    deletable
                                />
                            </NavigationMenu>
                        ))
                    }
                    <InputPictureElement
                        text="Upload another picture"
                        icon={`${URLs.assets}/Icons/add-photo-white.svg`}
                        handleSubmit={(picture: File) => handleUpload(picture, pictures.length)}
                    />
                </WrapperElement>
            </form>
        </>
    )

}