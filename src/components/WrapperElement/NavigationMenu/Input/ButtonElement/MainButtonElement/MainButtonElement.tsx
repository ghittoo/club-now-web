import SpinningLoader from "@/components/SpinningLoader/SpinningLoader"
import tayloredStyle from "./MainButtonElement.module.css"
import style from "../ButtonElement.module.css"
import Image from "next/image"

interface MainButtonProps{
    text: string, 
    icon: string, 
    handleClick: React.MouseEventHandler, 
    disabled?: boolean, 
    pending?: boolean, 
    tailoredStyle?: React.CSSProperties
}

export default function MainButtonElement({text, icon, handleClick, disabled, pending, tailoredStyle}: MainButtonProps){
    return(
        <button
            className={`${style.button} ${tayloredStyle.tayloredButton}`} 
            onClick={handleClick}
            disabled={disabled || pending}
            style={tailoredStyle}
        >
            { (pending)
                ? <SpinningLoader />
                : <Image
                    src={icon}
                    height={24}
                    width={24}
                    alt={`Button ${text}`}
                />
            }
            <p>{text}</p>
        </button>
    )
}