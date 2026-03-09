import Popup from "@/components/Popup/Popup";
import DividerElement from "@/components/WrapperElement/NavigationMenu/DividerElement/DividerElement";
import SecodaryInformationElement from "@/components/WrapperElement/NavigationMenu/Input/SecodaryInformationElement/SecodaryInformationElement";
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu";
import TextElement from "@/components/WrapperElement/NavigationMenu/TextElement/TextElement";
import WrapperElement from "@/components/WrapperElement/WrapperElement";

interface ClaimClubPopupProps{
    closePopup: React.MouseEventHandler
}

export default function ClaimClubPopup({closePopup}: ClaimClubPopupProps){
    return(
        <Popup
            title="Claim club"
            closePopup={closePopup}
        >
            <WrapperElement>
                <NavigationMenu>
                    <SecodaryInformationElement
                        title="Calim this club"
                        description="To claim this club you need to send an email to the address below specifying who you are, we will ask you to prove that you really own the club."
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