import getCurrencies from "@/utils/categoricalData/currencies"
import style from "./InputPriceElement.module.css"
import InputNumberElement from "../InputNumberElement/inputNumber"
import InputSelectElement from "../InputSelectElement/InputSelectElement"
import { ChangeEventHandler } from "react"

interface InputPriceProps{
    name: {currency: string, price: string}, 
    value: {currency: string | number, price: string | number}, 
    handleChange: ChangeEventHandler, 
    placeholder: string, 
    error?: boolean
}

export default function InputPriceElement({name: {currency: currencyFieldName, price: priceFieldName}, value: {currency: currencyFieldValue, price: priceFieldValue}, handleChange, placeholder, error}: InputPriceProps){
    return(
        <div className={style.field}>
            <InputSelectElement
                name={currencyFieldName}
                value={currencyFieldValue}
                options={getCurrencies()}
                handleChange={handleChange}
            />
            <InputNumberElement
                name={priceFieldName}
                placeholder={placeholder}
                handleChange={handleChange}
                value={priceFieldValue}
                error={error}
            />
        </div>
    )
}