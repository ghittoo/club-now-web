import Image from "next/image"
import style from "./ProfilePictureElement.module.css"
import NavigationMenu from "../NavigationMenu"

interface ProfilePictureElementProps{
    picture: string
}

export default function ProfilePictureElement({picture}: ProfilePictureElementProps){
    return(
        <NavigationMenu
            tailoredStyle={{
                display: "grid",
                justifyItems: "center",
                alignItems: "center",
            }}
        >
            <div className={style.element}>
                <div className={style.picture}>
                    <Image
                        src={picture}
                        alt={`Profile picture`}
                        fill
                    />
                </div>
            </div>
        </NavigationMenu>
    )
}