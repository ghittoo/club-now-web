import style from "./IconButtonElement.module.css"
import Image from "next/image"
import SpinningLoaderWhite from "@/components/SpinningLoader/SpinningLoaderWhite/SpinningLoaderWhite"

interface IconButtonElementProps{
    icon: string, 
    handleClick: React.MouseEventHandler, 
    disabled?: boolean, 
    pending?: boolean, 
    tailoredStyle?: React.CSSProperties
}

export default function IconButtonElement({icon, handleClick, disabled, pending, tailoredStyle}: IconButtonElementProps){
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
                    alt={`Icon Button`}
                />
            }
        </button>
    )
}