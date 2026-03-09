"use client"

import ServicesPopup from "./ServicesPopup/ServicesPopup"
import { Fragment, useState } from "react"
import ActionElement from "@/components/WrapperElement/NavigationMenu/ActionElement/ActionElement"
import DividerElement from "@/components/WrapperElement/NavigationMenu/DividerElement/DividerElement"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import style from "./Services.module.css"
import { URLs } from "@/utils/global"
import TextIconElement from "@/components/WrapperElement/NavigationMenu/TextIconElement/TextElement"
import ServiceData from "@/types/Club/ServiceData"

interface ServicesProps{
    services: ServiceData[]
}

export default function Services({services}: ServicesProps){
    const [isServicesPopupOpen, setServicesPopup] = useState<boolean>(false)

    function openPopup(): void {
        setServicesPopup(true)
    }

    function closePopup(): void {
        setServicesPopup(false)
    }

    return(
        <>
            <NavigationMenu 
                title={"Services"}
                tailoredStyle={{backgroundColor: "var(--background-secondary)"}}
            >
                <div className={style.servicesGrid}>
                    {
                        services.slice(0, 5).map((item, idx) => 
                            <Fragment key={item.id}>
                                <div> {/* Ha il solo scopo di far si che i due elementi contino come uno per la griglia altrimenti li posiziona su due colonne diverse */}
                                    <TextIconElement 
                                        icon={item.icon}
                                        text={item.name}
                                        tailoredStyle={{backgroundColor: "var(--background-secondary)"}}
                                    />
                                    {(idx !== 4) && 
                                        <DividerElement />
                                    }
                                </div>
                            </Fragment>
                        )
                    }
                    <ActionElement
                        text="Show more"
                        icon={`${URLs.assets}/Icons/show-more-blue.svg`}
                        handleClick={openPopup}
                        tailoredStyle={{
                            color: "var(--blue)",
                            backgroundColor: "var(--background-secondary)",
                            fontWeight: "normal",
                        }}
                    />
                </div>
            </NavigationMenu>
            { isServicesPopupOpen && <ServicesPopup services={services} closePopup={closePopup} /> }
        </>
    )
}