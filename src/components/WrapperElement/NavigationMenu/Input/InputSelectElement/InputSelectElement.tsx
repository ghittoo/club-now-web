import { ChangeEventHandler, JSX, useId } from "react"
import style from "./InputSelectElement.module.css"

interface InputSelectProps{
    name: string, 
    value: string | number, 
    options: JSX.Element, 
    handleChange: ChangeEventHandler, 
    error?: boolean
}

export default function InputSelectElement({name, value, options, handleChange, error}: InputSelectProps){
    const fieldId = useId()

    return(
        <label htmlFor={fieldId} className={style.field}>
            <select 
                id={fieldId}
                onChange={handleChange}
                name={name}
                value={(value !== "") ? value : "-1"} // -1 è sempre la <option> di default disabled che indica cosa fare con la field
                className={(error) ? style.error : ''}
            >
                {options}
            </select>
        </label>
    )
}