import ImageBlurBgElement from "@/components/ImageBlurBgElement/ImageBlurBgElement"
import style from "./ClubRecap.module.css"
import InformationElement from "@/components/WrapperElement/NavigationMenu/InformationElement/InfomrationElement"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"

interface ClubRecapProps{
    image: string
    clubName: string
    city: string
    country: string
    rating: number
}

export default function ClubRecap({image, clubName, city, country, rating}: ClubRecapProps){
    return(
        <NavigationMenu>
            <ImageBlurBgElement url={image} />
            <InformationElement 
                content={
                    <>
                        <span className={style.heading}>
                            <span className={style.emphasis}>{clubName}</span> {`★ ${rating}`}
                        </span>
                        {`${city}, ${country}`}
                    </>
                }
            />
        </NavigationMenu>
    )
}