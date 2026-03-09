"use client"

import style from "./InputDateElement.module.css"
import { ChangeEventHandler, useId, useRef } from "react"

interface InputDateProps{
    text: string, 
    name: string, 
    handleChange: ChangeEventHandler, 
    value: string, 
    error?: boolean
}

export default function InputDateElement({text, name, handleChange, value, error}: InputDateProps) {
    const fieldId = useId()
    const field = useRef(null)

    return(
        <div className={style.element} onClick={() => field.current.focus()}>
            <p>{text}</p>
            <input 
                id={fieldId}
                ref={field}
                onChange={handleChange}
                type="date" 
                name={name}
                value={(value) 
                    ? value
                    : new Date().toISOString().split('T')[0]
                }
                className={`${style.field} ${(error) ? style.error : ''}`}
            />
        </div>
    )
}