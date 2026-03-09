import style from "./ButtonElement.module.css"
import Image from "next/image"
import SpinningLoaderWhite from "@/components/SpinningLoader/SpinningLoaderWhite/SpinningLoaderWhite"
import { MouseEventHandler } from "react"

interface ButtonElementProps{
    text: string, 
    icon: string, 
    handleClick?: MouseEventHandler, 
    disabled?: boolean, 
    pending?: boolean
    tailoredStyle?: React.CSSProperties
}

export default function ButtonElement({text, icon, handleClick, disabled, pending, tailoredStyle}: ButtonElementProps){
    return(
        <button 
            className={style.button} 
            onClick={handleClick}
            disabled={disabled || pending}
            style={tailoredStyle}
        >
            { (pending)
                ? <SpinningLoaderWhite />
                : <Image
                    src={icon}
                    height={16}
                    width={16}
                    alt={`Button ${text}`}
                />
            }
            <p>{text}</p>
        </button>
    )
}