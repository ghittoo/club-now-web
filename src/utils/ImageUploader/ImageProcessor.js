import convert from "heic-convert/browser"
import imageCompression from 'browser-image-compression'

export default async function imageProcessor(file) {
    if(!file || !(file instanceof Blob)){
        throw{errorBanner: "Invalid Image"}
    }

    try{
        let rawImage = file

        //Conversione in JPEG se la foto è HEIC
        if (file.type === 'image/heic' || file.type === 'image/heif'){
            rawImage = await heicToJpeg(file)
        }
        
        if(isWebPSupported() == true){
            return await imageCompression(rawImage, {
                maxSizeMB: 1,
                maxWidthOrHeight: 1920,
                useWebWorker: true,
                initialQuality: 0.75,
                fileType: "image/webp"
            })

        } else {
            return await imageCompression(rawImage, {
                maxSizeMB: 1,
                maxWidthOrHeight: 1920,
                useWebWorker: true,
                initialQuality: 0.75,
                fileType: "image/jpeg"
            })
        }
        
    } catch(error){
        throw{errorBanner: error.message}
    }
}

/**
 * Controlla se la conversione in WEBP tramite canvas è supportata dal browser
 */
function isWebPSupported(){
    const canvas = document.createElement('canvas')
    
    canvas.width = 1
    canvas.height = 1

    try {
        return canvas.toDataURL('image/webp').indexOf('data:image/webp') === 0

    } catch(error) {
        return false
    }
}

/**
 * Converte le immagini HEIC in JPEG
 */
async function heicToJpeg(file){
    try {
        const arrayBuffer = await file.arrayBuffer()

        const outputBuffer = await convert({
            buffer: new Uint8Array(arrayBuffer),
            format: 'JPEG',
            quality: 1
        })

        return new Blob([outputBuffer], { type: 'image/jpeg' })

    } catch (error) {
        throw {errorBanner: "An error occurred durind the image conversion"}
    }
}