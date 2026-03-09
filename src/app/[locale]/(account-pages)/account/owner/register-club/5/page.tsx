"use client"

import Heading from "@/components/Heading/Heading"
import { useEffect } from "react"
import { getToken } from "@/utils/actions_authentication"
import { maxMediaSize } from "@/utils/validator"
import { URLs } from "@/utils/global"
import WrapperElement from "@/components/WrapperElement/WrapperElement"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import InputFileElement from "@/components/WrapperElement/NavigationMenu/Input/InputFileElement/InputFileElement"
import { useErrorBanner } from "@/components/AppProviders/providers/ErrorBannerProvider"
import { useSearchParams } from "next/navigation"
import { useRouter } from "@/i18n/navigation"

// const api_postGetPresignedUrl = `${URLs.backend}/api/Image/GetFilePresignedUploadUrl`
// const api_postNotifyUpload = `${URLs.backend}/api/Image/ConfirmClubFileUpload`

async function sendFile(file: File, clubId: string): Promise<void> {
    // const token = await getToken()
    // let response

    // /**
    //  * Richiesta di generazione del presigned url
    //  */
    // response = await fetch(`${api_postGetPresignedUrl}?clubId=${clubId}`, {
    //     method: 'POST',
    //     headers: { 
    //         'Accept': 'application/json',
    //         'Content-Type': 'application/json',
    //         'Authorization': token
    //     },
    //     body: JSON.stringify(file.type.split("/")[1]) // estrazione dell'estensione del file dal type
    // })
    // if (!response.ok){
    //     throw {errorBanner: `${await response.text()}`}
    // }
    // const {signedUrl, fileId} = await response.json() 


    // /**
    //  * Caricamento dell'immagine tramite il presigned url.
    //  */
    // response = await fetch(signedUrl, {
    //     method: 'PUT',
    //     headers: {
    //         'Content-Type': file.type
    //     },
    //     body: file
    // })
    // if (!response.ok){
    //     throw {errorBanner: `${await response.text()}`}
    // }

    // /**
    //  * Notifica il backend che l'immagine è stata caricata dal frontend e non aspetta la response dato 
    //  * che non ce n'è bisogno.
    //  */
    // fetch(`${api_postNotifyUpload}?clubId=${clubId}`, {
    //     method: 'POST',
    //     headers: { 
    //         'Content-Type': 'application/json',
    //         'Authorization': token
    //     },
    //     body: JSON.stringify(fileId)
    // })

    await new Promise((resolve) => setTimeout(resolve, 500))
}

export default function Step5() {
    const { setErrorBannerMessage } = useErrorBanner()
    const router = useRouter()

    const params = useSearchParams()
    const clubId = params.get('clubId')

    useEffect(() => {
        document.title = "Step 5 - Registration"
    }, [])

    async function handleSubmit(file: File): Promise<void> {
        try {
            if (file.size > maxMediaSize)
                throw { errorBanner: "Maximum size 10 MB" }

            await sendFile(file, clubId)
            router.push("/account/owner")

        } catch (error) {
            setErrorBannerMessage(error.errorBanner)
        }
    }

    return (
        <>
            <Heading title="Verify the club" path="/account/owner/" />
            <form onSubmit={e => e.preventDefault()}>
                <WrapperElement>
                    <NavigationMenu
                        title="Upload ownership/management document"
                        description="Upload a document that certifies you are the owner of the club or a management related document (such as utility bills, receipts, etc.). We need this to keep Club-Now safe from fraud. Once you submit the document, we will review it and confirm your registration as quickly as possible."
                    >
                        <InputFileElement
                            text="Upload document"
                            icon={`${URLs.assets}/Icons/upload-document-white.svg`}
                            handleSubmit={handleSubmit}
                        />
                    </NavigationMenu>
                </WrapperElement>
            </form>
        </>
    )
}