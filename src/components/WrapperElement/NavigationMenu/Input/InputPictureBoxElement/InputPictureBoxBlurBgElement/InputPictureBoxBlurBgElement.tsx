"use client"

import style from "./InputPictureBoxBlurBgElement.module.css"
import ImageBlurBgElement from "@/components/ImageBlurBgElement/ImageBlurBgElement"
import PictureBoxUploadPicture from "../pictureBoxUploadPicture/pictureBoxUploadPicture"
import PictureBoxDeletePicture from "../pictureBoxDeletePicture/pictureBoxDeletePicture"
import { URLs } from "@/utils/global"

interface InputPictureBoxBlurBgElementProps{
    picture: string, 
    handleUpload: Function, 
    handleDelete?: Function, 
    deletable?: boolean
}

export default function InputPictureBoxBlurBgElement({picture, handleUpload, handleDelete, deletable}: InputPictureBoxBlurBgElementProps){
    return(
        <div className={style.picture_container}>
            <ImageBlurBgElement 
                url={ (picture)
                    ? picture
                    : `${URLs.assets}/Placeholders/club-photo-placeholder.jpg`
                }
            />
            <PictureBoxUploadPicture handleUpload={handleUpload} />  
            { deletable &&
                <PictureBoxDeletePicture handleDelete={handleDelete} />
            }
        </div>
    )
}