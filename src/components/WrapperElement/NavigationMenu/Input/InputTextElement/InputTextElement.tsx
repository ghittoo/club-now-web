import style from "./InputTextElement.module.css"
import { useId } from "react"

interface InputTextElementProps{
    name: string
    placeholder: string
    handleChange: React.ChangeEventHandler
    defaultValue?: string
    value?: string
    error?: boolean
    tailoredStyle?: React.CSSProperties
}

export default function InputTextElement({name, placeholder, handleChange, defaultValue, value, error, tailoredStyle}: InputTextElementProps){
    const fieldId = useId()

    return(
        <input 
            id={fieldId}
            type="text" 
            name={name} 
            placeholder={placeholder} 
            value={value}
            defaultValue={defaultValue}
            onChange={handleChange}
            className={`${style.field} ${(error) ? style.error : ''}`}
            style={tailoredStyle}
        />
    )
}