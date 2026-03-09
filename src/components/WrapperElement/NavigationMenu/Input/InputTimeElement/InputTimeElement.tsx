import { ChangeEventHandler, useId } from "react"
import style from "./InputTimeElement.module.css"

interface InputTimeElementProps{
    name: string, 
    handleChange: ChangeEventHandler, 
    value: string, 
    error?: boolean, 
    disabled?: boolean
}

export default function InputTimeElement({name, handleChange, value, error, disabled}: InputTimeElementProps){
    const fieldId = useId()
    
    return(
        <input 
            id={fieldId}
            onChange={handleChange}
            type="time" 
            name={name} 
            className={`${style.field} ${(error) ? style.error : ''}`}
            defaultValue={value}
            readOnly={disabled}
        />
    )
}