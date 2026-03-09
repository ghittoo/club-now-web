"use client"

import style from "./PriceCard.module.css"
import { URLs } from "@/utils/global"
import InputTextElement from "../WrapperElement/NavigationMenu/Input/InputTextElement/InputTextElement"
import NavigationMenu from "../WrapperElement/NavigationMenu/NavigationMenu"
import InputCheckboxElement from "../WrapperElement/NavigationMenu/Input/InputCheckboxElement/InputCheckboxElement"
import InputNumberElement from "../WrapperElement/NavigationMenu/Input/InputNumberElement/inputNumber"
import DividerElement from "../WrapperElement/NavigationMenu/DividerElement/DividerElement"
import InputTextAreaElement from "../WrapperElement/NavigationMenu/Input/InputTextAreaElement/InputTextAreaElement"
import InputPriceElement from "../WrapperElement/NavigationMenu/Input/InputPriceElement/InputPriceElement"
import RedButtonElement from "../WrapperElement/NavigationMenu/Input/ButtonElement/RedButtonElement/RedButtonElement"
import Step4Data, { Step4Error } from "@/types/Account/Owner/RegisterClub/Step4Data"

interface SetPriceCardProps{
    fields: Step4Data, 
    setFields: React.Dispatch<React.SetStateAction<Step4Data>>, 
    cardIdx: number, 
    errors: Step4Error, 
    setErrors: React.Dispatch<React.SetStateAction<Step4Error>>, 
    deletable?: boolean
}

export default function SetPriceCard({fields, setFields, cardIdx, errors, setErrors, deletable}: SetPriceCardProps){
    function handleChange(e): void {
        if(e.target.name === "womenDiscount"){

            setFields(fields => {
                let fieldsCopy = fields.prices.slice()
                fieldsCopy[cardIdx][e.target.name] = e.target.checked

                return {
                    ...fields,
                    prices: fieldsCopy
                }            
            })

        } else {
            setFields(fields => {
                let fieldsCopy = fields.prices.slice()
                fieldsCopy[cardIdx][e.target.name] = e.target.value

                return {
                    ...fields,
                    prices: fieldsCopy
                }
            })
        }

        if(errors.prices[cardIdx]?.[e.target.name]){
            setErrors(errors => { 
                let errorsCopy = errors.prices.slice()
                errorsCopy[cardIdx][e.target.name] = false

                return {
                    ...errors,
                    prices: errorsCopy
                }
            })
        }
    }

    function handleDelete(cardIdx: number): void {
        setFields(fields => ({
            ...fields,
            prices: fields.prices.filter((item, idx) => idx !== cardIdx) 
        }))

        setErrors(errors => ({ 
            ...errors,
            prices: errors.prices.filter((item, idx) => idx !== cardIdx) 
        }))
    }

    return(
        <div className={style.priceCard} >
            <NavigationMenu 
                title="Entry type"
                description="Specify the type of entry (e.g., standard entry, table, privé)."
            >
                <InputTextElement
                    name="entryType"
                    placeholder="Entry type"
                    handleChange={e => handleChange(e)}
                    value={fields.prices[cardIdx].entryType}
                    error={errors.prices[cardIdx].entryType}
                />
            </NavigationMenu>
            <NavigationMenu 
                title="Price"
                description="If the club offers a women's discount, enter the amount in this section."
            >
                <InputPriceElement
                    name={{currency: "currencyCode", price: "pricePerPerson"}}
                    value={{currency: fields.prices[cardIdx].currencyCode, price: fields.prices[cardIdx].pricePerPerson}}
                    placeholder="Price per person"
                    handleChange={e => handleChange(e)}
                    error={errors.prices[cardIdx].pricePerPerson}
                />
                <DividerElement />
                <InputCheckboxElement
                    text="Women's discount?"
                    handleChange={e => handleChange(e)}
                    name="womenDiscount"
                    value={fields.prices[cardIdx].womenDiscount}
                />
                { (fields.prices[cardIdx].womenDiscount == true) &&
                    <>
                        <DividerElement />
                        <InputPriceElement
                            name={{currency: "currencyCode", price: "womenDiscountPrice"}}
                            value={{currency: fields.prices[cardIdx].currencyCode, price: fields.prices[cardIdx].womenDiscountPrice}}
                            placeholder="Reduced price"
                            handleChange={e => handleChange(e)}
                            error={errors.prices[cardIdx].womenDiscountPrice}
                        />
                    </>
                }
            </NavigationMenu>
            <NavigationMenu 
                title="Number of participants"
                description="Enter the minimum and maximum number of participants. For example, for a single-person entry, set both the minimum and maximum to 1. For a table entry, specify the minimum and maximum number of participants allowed."
            >
                <InputNumberElement 
                    name="minParticipants"
                    placeholder="Minimum number of participants"
                    handleChange={e => handleChange(e)}
                    value={fields.prices[cardIdx].minParticipants}
                    error={errors.prices[cardIdx].minParticipants}
                />
                <DividerElement />
                <InputNumberElement
                    name="maxParticipants"
                    placeholder="Maximum number of participants"
                    handleChange={e => handleChange(e)}
                    value={fields.prices[cardIdx].maxParticipants}
                    error={errors.prices[cardIdx].maxParticipants}
                />
            </NavigationMenu>
            <NavigationMenu
                title="Additional information"
                description="Enter useful information for customers who are interested in this type of entry."
            >
                <InputTextAreaElement
                    name="additionalInfo"
                    placeholder="Enter additional information"
                    handleChange={e => handleChange(e)}
                    value={fields.prices[cardIdx].additionalInfo}
                    error={errors.prices[cardIdx].additionalInfo}
                />
            </NavigationMenu>
            { deletable &&
                <RedButtonElement 
                    text="Delete"
                    icon={`${URLs.assets}/Icons/delete-red.svg`}
                    handleClick={() => handleDelete(cardIdx)}
                />
            }
        </div>
    )
}