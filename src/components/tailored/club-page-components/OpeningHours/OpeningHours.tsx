"use client"

import { dayMap } from "@/utils/categoricalData/days"
import style from "./OpeningHours.module.css"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import DividerElement from "@/components/WrapperElement/NavigationMenu/DividerElement/DividerElement"
import TextElement from "@/components/WrapperElement/NavigationMenu/TextElement/TextElement"
import { HoursData } from "@/types/Club/OpeningsData"
import { useEffect, useState } from "react"

interface OpeningHoursProps{
    hours: HoursData[]
}

export default function OpeningHours({hours}: OpeningHoursProps){
    const [screenWidth, setScreenWidth] = useState(0)

    useEffect(() => {
        if (typeof window !== "undefined") {
            setScreenWidth(window.innerWidth)

            function handleResize() {
                setScreenWidth(window.innerWidth)
            }

            window.addEventListener('resize', handleResize)
            return () => window.removeEventListener('resize', handleResize)
        }
    }, [])

    return(
        <NavigationMenu 
            title={screenWidth > 820 && <span>&#8203;</span>}
            tailoredStyle={{backgroundColor: "var(--background-secondary)"}}
        >
            {
                hours.map((item, idx) => 
                    <div key={idx}>
                        <div className={style.row}>
                            <TextElement 
                                text={dayMap.get(item.day).name} 
                                tailoredStyle={{backgroundColor: "var(--background-secondary)"}}
                            />
                            <TextElement 
                                text={(item.opening !== null) 
                                    ? `${item.opening} - ${item.closure}`
                                    : "Closed"
                                } 
                                tailoredStyle={{backgroundColor: "var(--background-secondary)"}}
                            />
                        </div>
                        {(idx !== hours.length - 1) && <DividerElement />}
                    </div>
                )
            }
        </NavigationMenu>
    )
}