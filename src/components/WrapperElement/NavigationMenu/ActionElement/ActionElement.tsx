"use client"

import Image from "next/image"
import style from "./ActionElement.module.css"

interface ActionElement{
    handleClick: React.MouseEventHandler, 
    icon: string, 
    text: string, 
    tailoredStyle?: React.CSSProperties
}

export default function ActionElement({handleClick, icon, text, tailoredStyle}: ActionElement){
    return(
        <button className={style.element} onClick={handleClick} style={tailoredStyle}>
            <Image
                src={icon}
                width={16}
                height={16}
                alt={`Action ${text}`}
            />
            <p className={style.text}>{text}</p>
        </button>
    )
}