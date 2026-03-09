import Popup from "@/components/Popup/Popup"
import InformationElement from "@/components/WrapperElement/NavigationMenu/InformationElement/InfomrationElement"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"

interface TextPopupProps{
    title: string
    text: string | React.ReactNode
    handleClosePopup: React.MouseEventHandler
}

export default function TextPopup({title, text, handleClosePopup}: TextPopupProps){
    return(
        <Popup 
            title={title}
            closePopup={handleClosePopup}
        >
            <NavigationMenu>
                <InformationElement 
                    tailoredStyle={{whiteSpace: "pre-wrap"}}
                    content={text}
                />
            </NavigationMenu>
        </Popup>
    )
}