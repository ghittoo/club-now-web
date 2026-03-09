import style from "./InputPasswordElement.module.css"
import { useId } from "react"

interface InputPasswordElementProps{
    name: string, 
    placeholder: string, 
    handleChange: React.ChangeEventHandler, 
    defaultValue?: string, 
    value?: string, 
    error?: boolean
}

export default function InputPasswordElement({name, placeholder, handleChange, defaultValue, value, error}: InputPasswordElementProps){
    const fieldId = useId()

    return(
        <input 
            id={fieldId}
            type="password" 
            name={name} 
            placeholder={placeholder} 
            value={value}
            defaultValue={defaultValue}
            onChange={handleChange}
            className={`${style.field} ${(error) ? style.error : ''}`}
        />
    )
}