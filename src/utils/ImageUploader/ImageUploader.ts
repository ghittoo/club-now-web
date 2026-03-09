import { getToken } from "../actions_authentication"
import imageProcessor from "./ImageProcessor"

interface UploadParams {
    image: File
    api_getPresignedUrl: string
    api_postNotifyUpload: string
    
    //optional params
    eventId?: string
    position?: number
}

export default class ImageUploader{
    async upload({image, api_getPresignedUrl, api_postNotifyUpload, eventId, position}: UploadParams): Promise<File>{
        const response = await this.generatePresignedUrl(api_getPresignedUrl, eventId)
        const presignedUrl = response.signedUrl
        const imageId = response.imageId
        
        const processedBlob = await imageProcessor(image)
        await this.uploadToPresignedUrl(presignedUrl, processedBlob)
        
        this.notifyUpload(api_postNotifyUpload, imageId, eventId, position)

        return processedBlob
    }

    /**
     * Request to generate a presigned url
     */
    private async generatePresignedUrl(apiEndpoint: string, eventId?: string): Promise<ImagePresignedUrl>{
        const token = await getToken()
        let response: Response

        if (eventId !== undefined){
            response = await fetch(apiEndpoint, {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': token
                },
                body: JSON.stringify(eventId)
            })

        } else {
            response = await fetch(apiEndpoint, {
                method: 'GET',
                headers: { 'Authorization': token }
            })
        }
        
        if (response.ok){
            return await response.json()

        } else {
            throw {errorBanner: `${await response.text()}`}
        }
    }

    /**
     * Upload of the image to the presigned url
     */
    private async uploadToPresignedUrl(signedUrl: string, image: File): Promise<void>{
        const response = await fetch(signedUrl, {
            method: 'PUT',
            headers: { 'Content-Type': 'image/webp' },
            body: image
        })
        if(response.ok){
            return

        } else {
            throw {errorBanner: `${await response.text()}`}
        }
    }

    /**
     * Notifies the backend that the upload of the image is complete. There is no need to wait the competion of this request
     */
    private async notifyUpload(apiEndpoint: string, imageId: string, eventId?: string, position?: number): Promise<void>{
        const token = await getToken()
        const payload = this.getNotifyUploadPayload(imageId, eventId, position)

        await fetch(apiEndpoint, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': token
            },
            body: JSON.stringify(payload)
        })
    }

    private getNotifyUploadPayload(imageId: string, eventId?: string, position?: number){
        if(eventId !== undefined){
            return{
                "imageId": imageId,
                "eventId": eventId
            }

        } else if (position !== undefined){
            return{
                "imageId": imageId,
                "index": position
            }

        } else {
            return imageId
        }
    }
}