"use client"

import style from "./InputRatingElement.module.css"

interface InputRatingElement{
    handleChange: React.ChangeEventHandler, 
    name: string, 
    value?: 1 | 2 | 3 | 4 | 5 | null, 
    error?: boolean
}

export default function InputRatingElement({handleChange, name, value, error}: InputRatingElement){
    return(
        <div className={style.field}>
            <label className={(error) ? style.error : ''}>
                Tap to rate
            </label>
            <div className={style.group}>
                <input 
                    className={style.checkbox}
                    type="checkbox" 
                    name={name} 
                    value={1}
                    checked={value >= 1}
                    onChange={handleChange}
                />
                <input 
                    className={style.checkbox}
                    type="checkbox" 
                    name={name} 
                    value={2}
                    checked={value >= 2}
                    onChange={handleChange}
                />
                <input 
                    className={style.checkbox}
                    type="checkbox" 
                    name={name} 
                    value={3}
                    checked={value >= 3}
                    onChange={handleChange}
                />
                <input 
                    className={style.checkbox}
                    type="checkbox" 
                    name={name} 
                    value={4}
                    checked={value >= 4}
                    onChange={handleChange}
                />
                <input 
                    className={style.checkbox}
                    type="checkbox" 
                    name={name} 
                    value={5}
                    checked={value >= 5}
                    onChange={handleChange}
                />
            </div>
        </div>
    )
}