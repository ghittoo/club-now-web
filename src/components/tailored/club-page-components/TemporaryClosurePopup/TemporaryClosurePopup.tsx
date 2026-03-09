import Popup from "@/components/Popup/Popup"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import InformationElement from "@/components/WrapperElement/NavigationMenu/InformationElement/InfomrationElement"
import DividerElement from "@/components/WrapperElement/NavigationMenu/DividerElement/DividerElement"
import DateElement from "@/components/WrapperElement/NavigationMenu/DateElement/DateElement"

interface TemporaryClosurePopupProps{
    start: string
    end: string
    message: string
    handleClosePopup: React.MouseEventHandler
}

export default function TemporaryClosurePopup({start, end, message, handleClosePopup}: TemporaryClosurePopupProps){
    return(
        <Popup 
            title="Temporary closure"
            closePopup={handleClosePopup}
        >
            <NavigationMenu>
                <DateElement 
                    text="Start"
                    date={start}
                />
                <DividerElement />
                <DateElement 
                    text="End"
                    date={end}
                />            
            </NavigationMenu>
            <NavigationMenu title="Message">
                <InformationElement 
                    content={message}
                />
            </NavigationMenu>
        </Popup>
    )
}