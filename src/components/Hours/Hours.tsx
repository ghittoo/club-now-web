"use client"

import style from "./Hours.module.css"
import { days } from "@/utils/categoricalData/days"
import InputCheckboxElement from "@/components/WrapperElement/NavigationMenu/Input/InputCheckboxElement/InputCheckboxElement"
import InputTimeElement from "@/components/WrapperElement/NavigationMenu/Input/InputTimeElement/InputTimeElement"
import DividerElement from "@/components/WrapperElement/NavigationMenu/DividerElement/DividerElement"
import { HoursPreferencesError } from "@/types/Account/Owner/Preferences/HoursPreferences"
import HoursPreferences from "@/types/Account/Owner/Preferences/HoursPreferences"

interface HoursProps{
    fields: HoursPreferences, 
    setFields: React.Dispatch<React.SetStateAction<HoursPreferences>>, 
    errors: HoursPreferencesError
    setErrors: React.Dispatch<React.SetStateAction<HoursPreferencesError>>, 
}

export default function Hours({fields, setFields, errors, setErrors}: HoursProps){
    function handleChange(e): void {
        if(e.target.type === "checkbox"){
            setFields(fields => {
                const currentValue = fields.hours.find(item => item.day === e.target.name).selected

                return{
                    ...fields,
                    hours: fields.hours.map(item => 
                        (item.day === e.target.name)
                            ? {...item, selected: !currentValue}
                            : item
                    )                
                }
            })

        } else if((e.target.name).includes("opening")){
            setFields(fields => ({
                ...fields,
                hours: fields.hours.map(item => 
                    (item.day === e.target.name.substr(0, 20))
                    ? {...item, opening: e.target.value}
                    : item
                )
            }))

        } else if((e.target.name).includes("closure")){
            setFields(fields => ({
                ...fields,
                hours: fields.hours.map(item => 
                    (item.day === e.target.name.substr(0, 20))
                    ? {...item, closure: e.target.value}
                    : item
                )
            }))
        }

        if(errors.hours === true){
            setErrors(errors => ({
                ...errors, 
                hours: false, 
            }))
        }
    }

    return (
        <div>
            <div className={`${style.timetable} ${style.labels}`}>
                <p className={style.labelDays}>Club open</p>
                <p className={style.lebelOpening}>Opening</p>
                <p className={style.labelClosing}>Closing</p>
            </div>
            <div className={style.timetable}>
                <InputCheckboxElement 
                    text="Monday"
                    handleChange={e => handleChange(e)}
                    name={days[0].id}
                    value={fields.hours[0].selected}
                    error={errors.hours && true}
                />
                <InputTimeElement
                    name={`${days[0].id}-opening`}
                    handleChange={e => handleChange(e)}
                    value={fields.hours[0].opening} 
                    error={errors.hours && true}
                    disabled={!fields.hours[0].selected}
                />
                <InputTimeElement
                    name={`${days[0].id}-closure`}
                    handleChange={e => handleChange(e)}
                    value={fields.hours[0].closure} 
                    error={errors.hours && true}
                    disabled={!fields.hours[0].selected}
                />
            </div>
            <DividerElement />
            <div className={style.timetable}>
                <InputCheckboxElement 
                    text="Tuesday"
                    handleChange={e => handleChange(e)}
                    name={days[1].id}
                    value={fields.hours[1].selected}
                    error={errors.hours && true}
                />
                <InputTimeElement
                    name={`${days[1].id}-opening`}
                    handleChange={e => handleChange(e)}
                    value={fields.hours[1].opening} 
                    error={errors.hours && true}
                    disabled={!fields.hours[1].selected}
                />
                <InputTimeElement
                    name={`${days[1].id}-closure`}
                    handleChange={e => handleChange(e)}
                    value={fields.hours[1].closure} 
                    error={errors.hours && true}
                    disabled={!fields.hours[1].selected}
                />
            </div>
            <DividerElement />
            <div className={style.timetable}>
                <InputCheckboxElement 
                    text="Wednesday"
                    handleChange={e => handleChange(e)}
                    name={days[2].id}
                    value={fields.hours[2].selected}
                    error={errors.hours && true}
                />
                <InputTimeElement
                    name={`${days[2].id}-opening`}
                    handleChange={e => handleChange(e)}
                    value={fields.hours[2].opening} 
                    error={errors.hours && true}
                    disabled={!fields.hours[2].selected}
                />
                <InputTimeElement
                    name={`${days[2].id}-closure`}
                    handleChange={e => handleChange(e)}
                    value={fields.hours[2].closure} 
                    error={errors.hours && true}
                    disabled={!fields.hours[2].selected}
                />
            </div>
            <DividerElement />
            <div className={style.timetable}>
                <InputCheckboxElement 
                    text="Thursday"
                    handleChange={e => handleChange(e)}
                    name={days[3].id}
                    value={fields.hours[3].selected}
                    error={errors.hours && true}
                />
                <InputTimeElement
                    name={`${days[3].id}-opening`}
                    handleChange={e => handleChange(e)}
                    value={fields.hours[3].opening} 
                    error={errors.hours && true}
                    disabled={!fields.hours[3].selected}
                />
                <InputTimeElement
                    name={`${days[3].id}-closure`}
                    handleChange={e => handleChange(e)}
                    value={fields.hours[3].closure} 
                    error={errors.hours && true}
                    disabled={!fields.hours[3].selected}
                />
            </div>
            <DividerElement />
            <div className={style.timetable}>
                <InputCheckboxElement 
                    text="Friday"
                    handleChange={e => handleChange(e)}
                    name={days[4].id}
                    value={fields.hours[4].selected}
                    error={errors.hours && true}
                />
                <InputTimeElement
                    name={`${days[4].id}-opening`}
                    handleChange={e => handleChange(e)}
                    value={fields.hours[4].opening} 
                    error={errors.hours && true}
                    disabled={!fields.hours[4].selected}
                />
                <InputTimeElement
                    name={`${days[4].id}-closure`}
                    handleChange={e => handleChange(e)}
                    value={fields.hours[4].closure} 
                    error={errors.hours && true}
                    disabled={!fields.hours[4].selected}
                />
            </div>
            <DividerElement />
            <div className={style.timetable}>
            <InputCheckboxElement 
                    text="Saturday"
                    handleChange={e => handleChange(e)}
                    name={days[5].id}
                    value={fields.hours[5].selected}
                    error={errors.hours && true}
                />
                <InputTimeElement
                    name={`${days[5].id}-opening`}
                    handleChange={e => handleChange(e)}
                    value={fields.hours[5].opening} 
                    error={errors.hours && true}
                    disabled={!fields.hours[5].selected}
                />
                <InputTimeElement
                    name={`${days[5].id}-closure`}
                    handleChange={e => handleChange(e)}
                    value={fields.hours[5].closure} 
                    error={errors.hours && true}
                    disabled={!fields.hours[5].selected}
                />
            </div>
            <DividerElement />
            <div className={style.timetable}>
                <InputCheckboxElement 
                    text="Sunday"
                    handleChange={e => handleChange(e)}
                    name={days[6].id}
                    value={fields.hours[6].selected}
                    error={errors.hours && true}
                />
                <InputTimeElement
                    name={`${days[6].id}-opening`}
                    handleChange={e => handleChange(e)}
                    value={fields.hours[6].opening} 
                    error={errors.hours && true}
                    disabled={!fields.hours[6].selected}
                />
                <InputTimeElement
                    name={`${days[6].id}-closure`}
                    handleChange={e => handleChange(e)}
                    value={fields.hours[6].closure} 
                    error={errors.hours && true}
                    disabled={!fields.hours[6].selected}
                />
            </div>
        </div>
    )
}