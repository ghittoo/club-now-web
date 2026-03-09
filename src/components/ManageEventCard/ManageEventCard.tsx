"use client"

import ImageBlurBgElement from "@/components/ImageBlurBgElement/ImageBlurBgElement"
import style from "./ManageEventCard.module.css"
import { URLs } from "@/utils/global"
import ButtonElement from "../WrapperElement/NavigationMenu/Input/ButtonElement/ButtonElement"
import RedButtonElement from "../WrapperElement/NavigationMenu/Input/ButtonElement/RedButtonElement/RedButtonElement"
import { MouseEventHandler } from "react"
import DateComponent from "@/utils/Formatter/DateFormatter/DateComponent"

interface ManageEventCardProps{
    image: string, 
    name: string, 
    date: string, 
    handleEdit: MouseEventHandler, 
    handleDelete: MouseEventHandler
}

export default function ManageEventCard({image, name, date, handleEdit, handleDelete}: ManageEventCardProps){
    return(
        <div className={style.card}>
            <ImageBlurBgElement url={image} />
            <div className={style.infos}>
                <h2 className={style.title}>{name}</h2>
                <p><DateComponent date={date}/></p>
                <div className={style.buttons}>
                    <ButtonElement 
                        text="Edit"
                        icon={`${URLs.assets}/Icons/edit-white.svg`}
                        handleClick={handleEdit}
                    />
                    <RedButtonElement 
                        text="Delete"
                        icon={`${URLs.assets}/Icons/delete-red.svg`}
                        handleClick={handleDelete}
                    />
                </div>
            </div>
        </div>
    )
}