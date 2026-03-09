"use client"

import Image from "next/image"
import style from "./InputPictureBoxElement.module.css"
import PictureBoxUploadPicture from "./pictureBoxUploadPicture/pictureBoxUploadPicture"
import PictureBoxDeletePicture from "./pictureBoxDeletePicture/pictureBoxDeletePicture"
import { URLs } from "@/utils/global"

interface InputPictureBoxProps{
    picture: string, 
    handleUpload: Function, 
    handleDelete?: Function, 
    deletable?: boolean
}

export default function InputPictureBoxElement({picture, handleUpload, handleDelete, deletable}: InputPictureBoxProps){
    return(
        <div className={style.picture_container}>
            <div className={style.display_picture}>
                <Image
                    src={ (picture) //se è null fa vedere il placeholder
                        ? picture
                        : `${URLs.assets}/Placeholders/club-photo-placeholder.jpg`
                    }
                    alt="Club picture"
                    fill
                />
            </div>
            <PictureBoxUploadPicture handleUpload={handleUpload} />
            { deletable &&
                <PictureBoxDeletePicture handleDelete={handleDelete} />
            }
        </div>
    )
}