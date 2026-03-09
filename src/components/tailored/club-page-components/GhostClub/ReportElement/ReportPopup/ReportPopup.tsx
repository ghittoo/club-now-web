import Popup from "@/components/Popup/Popup"
import DividerElement from "@/components/WrapperElement/NavigationMenu/DividerElement/DividerElement"
import SecodaryInformationElement from "@/components/WrapperElement/NavigationMenu/Input/SecodaryInformationElement/SecodaryInformationElement"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import TextElement from "@/components/WrapperElement/NavigationMenu/TextElement/TextElement"
import WrapperElement from "@/components/WrapperElement/WrapperElement"

interface ReportPopupProps{
    closePopup: React.MouseEventHandler
}

export default function ReportPopup({closePopup}: ReportPopupProps){
    return(
        <Popup
            title="Report"
            closePopup={closePopup}
        >
            <WrapperElement>
                <NavigationMenu>
                    <SecodaryInformationElement
                        title="Report"
                        description="To report inaccuracies in page content or copyright violations for images, please reach out through this email address."
                    />
                    <DividerElement />
                    <TextElement
                        text="support@club-now.com"
                    />
                </NavigationMenu>
            </WrapperElement>
        </Popup>
    )
}