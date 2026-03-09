"use client"

import style from "./ClubHeading.module.css"

interface ClubHeadingProps{
    name: string, 
    averageRating: number
}

export default function ClubHeading({name, averageRating}: ClubHeadingProps){
    return(
        <div className={style.ClubHeading}>
            <h2>{name}</h2> 
            <p>★ {averageRating}</p>
        </div>
    )
}