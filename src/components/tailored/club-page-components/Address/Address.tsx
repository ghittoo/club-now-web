"use client"

import style from "./Address.module.css"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import InformationElement from "@/components/WrapperElement/NavigationMenu/InformationElement/InfomrationElement"
import AddressData from "@/types/Club/AddressData"

export default function Address({country, city, street, streetNumber, area}: AddressData){
    return(
        <NavigationMenu>
            <InformationElement 
                content={
                    <>
                        <span className={style.emphasis}>{`${city}, ${country}`}</span>
                        <br />
                        {`${street} ${streetNumber}` + (area != "" ? `, ${area}` : "")}
                    </>
                }
                tailoredStyle={{backgroundColor: "var(--background-secondary)"}}
            />
        </NavigationMenu>
    )
}