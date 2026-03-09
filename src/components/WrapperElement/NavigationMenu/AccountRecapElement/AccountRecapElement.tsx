import Image from "next/image"
import style from "./AccountRecapElement.module.css"

interface AccountRecapElementProps{
    fullName: string, 
    pictureUrl: string
}

export default function AccountRecapElement({fullName, pictureUrl}: AccountRecapElementProps){
    return(
        <div className={style.element}>
            <div className={style.picture}>
                <Image
                    src={pictureUrl}
                    alt={`Picture of ${fullName}`}
                    fill
                />
            </div>
            <p className={style.text}>{fullName}</p>
        </div>
    )
}