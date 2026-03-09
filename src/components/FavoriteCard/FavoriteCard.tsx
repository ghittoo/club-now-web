import { Link } from "@/i18n/navigation"
import style from "./FavoriteCard.module.css"
import ImageBlurBgElement from "../ImageBlurBgElement/ImageBlurBgElement"
import { URLs } from "@/utils/global"
import ButtonElement from "../WrapperElement/NavigationMenu/Input/ButtonElement/ButtonElement"
import FavoriteData from "@/types/Account/User/FavoriteData"

interface FavoriteCardProps extends FavoriteData{
    handleClick: Function
}

export default function FavoriteCard({clubId, image, name, city, country, rating, handleClick}: FavoriteCardProps){
    const clubPath = `/club/${clubId}`

    return(
        <Link href={clubPath}>
            <div className={style.card}>
                <ImageBlurBgElement url={image} />
                <div className={style.infos}>
                    <span className={style.heading}>
                        <h2>{name}</h2>
                        <p>{`★ ${rating}`}</p>       
                    </span>
                    <p className={style.position}>{`${city}, ${country}`}</p>
                    <ButtonElement
                        text="Remove from favorites"
                        icon={`${URLs.assets}/Icons/remove-favorite-white.svg`}
                        handleClick={(e) => {
                            e.preventDefault()
                            handleClick()
                        }}
                    />
                </div>
            </div>
        </Link>
    )
}