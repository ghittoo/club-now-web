import style from "./inputNumber.module.css"
import { useEffect, useId, useRef } from 'react'

interface InputNumberProps{
    name: string, 
    placeholder: string, 
    handleChange: React.ChangeEventHandler, 
    value?: number | string, 
    error?: boolean
}

export default function InputNumberElement({name, placeholder, handleChange, value, error}: InputNumberProps){
    const fieldId = useId()
    const fieldRef = useRef(null)

    //evita che lo scroll sull'input field ne modifichi il valore
    useEffect(() => {
        const field = fieldRef.current

        function handleWheel(e): void {
            e.preventDefault() 
        }

        field.addEventListener('wheel', handleWheel, { passive: false })

        return () => field.removeEventListener('wheel', handleWheel)
    }, [])

    return(
        <input 
            ref={fieldRef}
            id={fieldId}
            type="number" 
            inputMode="numeric"
            name={name} 
            placeholder={placeholder} 
            value={value}
            onChange={handleChange}
            className={`${style.field} ${(error) ? style.error : ''}`}
        />
    )
}