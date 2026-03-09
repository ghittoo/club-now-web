"use client"

import { useRef, useState } from "react"
import style from "./pictureBoxUploadPicture.module.css"
import SpinningLoader from "@/components/SpinningLoader/SpinningLoader"
import Image from "next/image"
import { URLs } from "@/utils/global"

interface PictureBoxUploadPictureProps{
    handleUpload: Function
}

export default function PictureBoxUploadPicture({handleUpload}: PictureBoxUploadPictureProps){
    const inputFile = useRef(null)
    const [isPending, setIsPending] = useState<boolean>(false)

    function handleClick(): void{
        inputFile.current.click()
    }

    async function handleChange(): Promise<void> {
        setIsPending(true)

        const picture: File = inputFile.current.files[0]
        await handleUpload(picture)
        
        setIsPending(false)
    }

    return(
        <>
            <input 
                className={style.input}
                ref={inputFile}
                type="file" 
                accept="image/*"
                onChange={handleChange}
            />
            <button 
                className={`${style.circular_button_text} ${style.change}`}
                onClick={handleClick}
                disabled={isPending}
            >
                { (isPending)
                    ?   <>
                            <SpinningLoader />
                            <p>Uploading photo</p>
                        </>
                    :   <>
                            <Image 
                                src={`${URLs.assets}/Icons/add-photo-black.svg`}
                                height={24}
                                width={24}
                                alt={"Upload photo"}
                            />
                            <p>Upload photo</p>
                        </>
                }
            </button>
        </>
    )
}