"use client"

import { useEffect, useState } from "react"
import { dateFormatter } from "./dateFormatter"

interface DateComponentProps{
    date: string
}

export default function DateComponent({date}: DateComponentProps){
    const [dateFormatted, setDateFormatted] = useState<string>("")

    useEffect(() => { 
        setDateFormatted(dateFormatter(date))
    }, [date])

    return(dateFormatted)
}