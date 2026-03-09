import style from "../ButtonElement.module.css"
import tayloredStyle from "./RedButtonElement.module.css"
import Image from "next/image"
import SpinningLoaderRed from "@/components/SpinningLoader/SpinningLoaderRed/SpinningLoaderRed"

interface RedButtonElementProps{
    text: string, 
    icon: string, 
    handleClick: React.MouseEventHandler, 
    disabled?: boolean, 
    pending?: boolean
}

export default function RedButtonElement({text, icon, handleClick, disabled, pending}: RedButtonElementProps){
    return(
        <button 
            className={style.button} 
            onClick={handleClick}
            disabled={disabled || pending}
        >
            { (pending)
                ? <SpinningLoaderRed />
                : <Image
                    src={icon}
                    height={16}
                    width={16}
                    alt={`Button ${text}`}
                />
            }
            <p className={tayloredStyle.text}>{text}</p>
        </button>
    )
}