import { ChangeEventHandler, useId } from "react"
import style from "./InputTextAreaElement.module.css"

interface InputTextAreaProps{
    name: string, 
    placeholder: string, 
    handleChange: ChangeEventHandler, 
    value: string,
    error?: boolean
}

export default function InputTextAreaElement({name, placeholder, handleChange, value, error}: InputTextAreaProps){
    const fieldId = useId()
   
    return(
        <textarea 
            id={fieldId}
            name={name} 
            placeholder={placeholder} 
            value={value}
            onChange={handleChange}
            className={ `${style.field} ${(error) ? style.error : ''}`}
        />
    )
}