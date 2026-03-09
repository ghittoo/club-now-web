"use client"

import { useRef, useState } from "react"
import style from "./InputFileElement.module.css"
import ButtonElement from "../ButtonElement/ButtonElement"

interface InputFileElementProps{
    text: string, 
    icon: string, 
    handleSubmit: Function 
}

export default function InputFileElement({text, icon, handleSubmit}: InputFileElementProps){
    const inputFile = useRef(null)
    const [isPending, setIsPending] = useState<boolean>(false)

    function handleClick(){
        inputFile.current.click()
    }

    async function handleChange(){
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
            />
            <input 
                ref={inputFile} 
                type="file" 
                className={style.input_file}
                onChange={handleChange}
            />
        </>
    )
}