"use client"

import { URLs } from "@/utils/global"
import style from "./error.module.css"
import ActionElement from "@/components/WrapperElement/NavigationMenu/ActionElement/ActionElement"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"

export default function Error({error, reset}){
    console.log(error)

    return(
        <div className={style.spaceAround}>
            <div className={style.banner}>
                <p>An error occurred</p>
                <NavigationMenu>
                    <ActionElement 
                        handleClick={reset}
                        icon={`${URLs.assets}/Icons/refresh-white.svg`}
                        text="Try again"
                    />
                </NavigationMenu>
            </div>
        </div>
    )
}