"use client"

import { useEffect, useState } from "react"
import Popup from "@/components/Popup/Popup"
import { URLs } from "@/utils/global"
import ActionElement from "@/components/WrapperElement/NavigationMenu/ActionElement/ActionElement"
import NavigationElement from "@/components/WrapperElement/NavigationMenu/NavigationElement/NavigationElement"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import WrapperElement from "@/components/WrapperElement/WrapperElement"
import DividerElement from "@/components/WrapperElement/NavigationMenu/DividerElement/DividerElement"

interface SharePopupProps{
    closePopup: React.MouseEventHandler
}

export default function SharePopup({closePopup}: SharePopupProps){
    const [copyEffect, setCopyEffect] = useState<boolean>(false)

    const currentUrl = window.location.href
    const title = `I found this club on club-now.com`
    const message = `Check out this club: ${currentUrl}`

    const emailLink = "mailto:?subject=" + encodeURIComponent(title) + "&body=" + encodeURIComponent(message)
    const messagesLink = "sms:?&body=" + encodeURIComponent(message)
    const whatspApplLink = "https://api.whatsapp.com/send?text=" + encodeURIComponent(message)
    const FacebooklLink = "https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(currentUrl) + "&quote=" + encodeURIComponent(title)
    const TelegramLink = "https://t.me/share/url?url=" + encodeURIComponent(currentUrl) + "&text=" + encodeURIComponent(title)
    const xLink = "https://x.com/intent/tweet?text=" + encodeURIComponent(message)

    useEffect(() => {
        document.body.classList.add("overlay")

        return (() => {
            document.body.classList.remove("overlay")
        })

    }, [])

    async function handleCopy(): Promise<void> {
        try {
            await navigator.clipboard.writeText(currentUrl)
            
            setCopyEffect(true)
            setTimeout(() => setCopyEffect(false), 2000)

        } catch (err) {
            console.error('An error occurred:', err)
        }
    }

    return(
        <Popup
            title="Share"
            closePopup={closePopup}
        >
            <WrapperElement>
                <NavigationMenu>
                    <ActionElement 
                        handleClick={handleCopy}
                        icon={ (copyEffect === true) 
                                ? `${URLs.assets}/Icons/Share/copy-url-confirm.svg`
                                : `${URLs.assets}/Icons/Share/copy-url.svg`
                        }
                        text={ (copyEffect === true) 
                            ? "Copied"
                            : "Copy link"
                        }
                    />
                    <DividerElement />
                    <NavigationElement 
                        path={emailLink}
                        icon={`${URLs.assets}/Icons/Share/email.svg`}
                        text="Email"
                    />
                    <DividerElement />
                    <NavigationElement 
                        path={messagesLink}
                        icon={`${URLs.assets}/Icons/Share/messages.svg`}
                        text="Messages"
                    /> 
                    <DividerElement />
                    <NavigationElement 
                        path={whatspApplLink}
                        icon={`${URLs.assets}/Icons/Share/whatsapp.svg`}
                        text="Whatsapp"
                    />
                    <DividerElement />
                    <NavigationElement 
                        path={FacebooklLink}
                        icon={`${URLs.assets}/Icons/Share/facebook.svg`}
                        text="Facebook"
                    />
                    <DividerElement />
                    <NavigationElement 
                        path={TelegramLink}
                        icon={`${URLs.assets}/Icons/Share/telegram.svg`}
                        text="Telegram"
                    />
                    <DividerElement />
                    <NavigationElement 
                        path={xLink}
                        icon={`${URLs.assets}/Icons/Share/x.svg`}
                        text="X"
                    />
                </NavigationMenu>
            </WrapperElement>
        </Popup>
    )
}