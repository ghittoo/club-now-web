"use client"

import { useState } from "react"
import style from "./pictureBoxDeletePicture.module.css"
import Image from "next/image"
import SpinningLoaderWhite from "@/components/SpinningLoader/SpinningLoaderWhite/SpinningLoaderWhite"
import { URLs } from "@/utils/global"

interface PictureBoxDeletePictureProps{
    handleDelete: Function
}

export default function PictureBoxDeletePicture({handleDelete}: PictureBoxDeletePictureProps){
    const [isPending, setIsPending] = useState<boolean>(false)

    async function handleClick(): Promise<void> {
        setIsPending(true)
        await handleDelete()
        setIsPending(false)
    }

    return(
        <button 
            className={`${style.circular_button} ${style.delete}`}
            onClick={handleClick}
            disabled={isPending}
        >
            { (isPending)
                ?   <SpinningLoaderWhite />
                :   <Image 
                        src={`${URLs.assets}/Icons/delete-white.svg`}
                        height={24}
                        width={24}
                        alt="Delete photo"
                    />
            }
        </button>
    )
}