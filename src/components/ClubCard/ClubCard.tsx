import style from '@/components/ClubCard/ClubCard.module.css'
import ClubCardData from '@/types/ClubCardData'
import priceFormatter from '@/utils/Formatter/PriceFormatter'
import Image from 'next/image'
import ImageBlurBgElement from '../ImageBlurBgElement/ImageBlurBgElement'
import { URLs } from '@/utils/global'
import { Link } from '@/i18n/navigation'

export default function ClubCard({clubId, name, address, rating, price, currencySymbol, image}: ClubCardData){
    return(
        <Link href={`/club/${clubId}`}>
            <div className={style.club_card}>
                <div className={style.image}>
                    { (image === null)
                        ?   <ImageBlurBgElement url={`${URLs.assets}/Placeholders/interrupted-registration-placeholder.png`} />
                        :   <Image 
                                src={image} 
                                alt={`${name}, ${address.city}`} 
                                fill
                            />
                    }

                </div>
                <div className={style.description}>
                    <p className={style.name}>{name}</p>
                    <p className={style.city}>{address.city}</p>
                    { (price === null)
                        ? <p className={style.street}>{`${address.street} ${address.streetNumber}`}</p>
                        : <p className={style.from}>From: <span>{`${priceFormatter(price)}${currencySymbol}`}</span></p>
                    }
                </div>
                <div className={style.rating}>
                    <p>{`★ ${rating}`}</p>
                </div>
            </div>
        </Link>
    )
}