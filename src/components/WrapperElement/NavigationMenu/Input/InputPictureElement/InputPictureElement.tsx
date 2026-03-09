"use client"

import { useRef, useState } from "react"
import style from "./InputPictureElement.module.css"
import ButtonElement from "../ButtonElement/ButtonElement"

interface InputPictureElementProps{
    text: string, 
    icon: string, 
    handleSubmit: Function
    tailoredStyle?: React.CSSProperties
}

export default function InputPictureElement({text, icon, handleSubmit, tailoredStyle}: InputPictureElementProps){
    const inputFile = useRef(null)
    const [isPending, setIsPending] = useState(false)

    function handleClick(): void {
        inputFile.current.click()
    }

    async function handleChange(): Promise<void> {
        setIsPending(true)

        const picture: File = inputFile.current.files[0]
        await handleSubmit(picture)
        
        setIsPending(false)
    }

    return(
        <>
            <ButtonElement
                text={text}
                icon={icon}
                handleClick={handleClick}
                pending={isPending}
                tailoredStyle={tailoredStyle}
            />
            <input 
                ref={inputFile} 
                type="file" 
                accept="image/*" 
                className={style.inputFile}
                onChange={handleChange}
            />
        </>
    )
}