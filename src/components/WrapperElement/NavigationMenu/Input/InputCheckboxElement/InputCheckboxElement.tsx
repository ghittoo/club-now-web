"use client"

import { useId, useRef } from "react"
import style from "./InputCheckboxElement.module.css"

interface InputCheckboxElement{
    text: string | React.ReactNode, 
    handleChange: React.ChangeEventHandler, 
    name: string, 
    value?: boolean 
    error?: boolean
}

export default function InputCheckboxElement({text, handleChange, name, value, error}: InputCheckboxElement){
    const fieldId = useId()
    const fieldRef = useRef(null)

    return(
        <div 
            className={style.field} 
            onClick={() => fieldRef.current.click()}
        >
            <label
                htmlFor={fieldId}
                className={(error) ? style.error : ''}   
                onClick={e => e.stopPropagation()}
            >
                {text}
            </label>
            <input 
                id={fieldId}
                ref={fieldRef}
                type="checkbox" 
                name={name} 
                checked={value}
                onChange={handleChange}
                onClick={e => e.stopPropagation()}
            />
        </div>
    )
}