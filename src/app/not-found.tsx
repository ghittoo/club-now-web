import style from "./not-found.module.css"
import NavigationElement from "@/components/WrapperElement/NavigationMenu/NavigationElement/NavigationElement"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import { URLs } from "@/utils/global"

export default function NotFound() {
    return(
        <div className={style.spaceAround}>
            <div className={style.banner}>
                <p>Page not found</p>
                <NavigationMenu>
                    <NavigationElement 
                        path={"/"}
                        text="Back to the homepage"
                        icon={`${URLs.assets}/Icons/refresh-white.svg`}
                    />
                </NavigationMenu>
            </div>
        </div>
    )
}