import { Fragment, useEffect } from "react"
import Popup from "@/components/Popup/Popup"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import WrapperElement from "@/components/WrapperElement/WrapperElement"
import DividerElement from "@/components/WrapperElement/NavigationMenu/DividerElement/DividerElement"
import TextIconElement from "@/components/WrapperElement/NavigationMenu/TextIconElement/TextElement"
import ServiceData from "@/types/Club/ServiceData"

interface ServicesPopupProps{
    services: ServiceData[], 
    closePopup: React.MouseEventHandler
}

export default function ServicesPopup({services, closePopup}: ServicesPopupProps){
    useEffect(() => {
        document.body.classList.add("overlay")

        return (() => {
            document.body.classList.remove("overlay")
        })

    }, [])

    return(
        <Popup
            title="Services"
            closePopup={closePopup}
        >
            <WrapperElement>
                <NavigationMenu>
                    {
                        services.map((item, idx) => 
                            <Fragment key={item.id}>
                                <TextIconElement 
                                    icon={item.icon}
                                    text={item.name}
                                />
                                {(idx != services.length -1) && <DividerElement />}
                            </Fragment>
                        )
                    }
                </NavigationMenu>
            </WrapperElement>
        </Popup>
    )
}