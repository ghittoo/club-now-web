import WrapperElement from "@/components/WrapperElement/WrapperElement"
import ClubHeading from "../ClubHeading/ClubHeading"
import DesktopImageGrid from "../DesktopImageGrid/DesktopImageGrid"
import MobileImageGrid from "../MobileImageGrid/MobileImageGrid"
import style from "./Club.module.css"
import Address from "../Address/Address"
import QuickActions from "../QuickActions/QuickActions"
import NavigationMenu from "@/components/WrapperElement/NavigationMenu/NavigationMenu"
import SeasonalClosure, { isClosed } from "../SeasonalClosure/SeasonalClosure"
import TemporaryClosure from "../TemporaryClosure/TemporaryClosure"
import FeaturedEvent from "../FeaturedEvent/FeaturedEvent"
import OpeningSeason from "../OpeningSeason/OpeningSeason"
import OpeningHours from "../OpeningHours/OpeningHours"
import Services from "../Services/Services"
import MusicGenres from "../MusicGenres/MusicGenres"
import DressCode from "../DressCode/DressCode"
import Description from "../Description/Description"
import Ratings from "../Ratings/Ratings"
import Reviews from "../Reviews/Reviews"
import DesktopPriceBar from "../DesktopPriceBar/DesktopPriceBar"
import MobilePriceBar from "../MobilePriceBar/MobilePriceBar"
import ClubData from "@/types/Club/ClubData"

interface ClubProps {
    data: ClubData
}

export default function Club({data}: ClubProps) {
    return(
        <>
            {/* --- Desktop --- */}
            <DesktopImageGrid
                images={data.images} 
            />

            {/* --- Mobile --- */}
            <MobileImageGrid
                images={data.images} 
            />

            <div className={style.main_container}>
                <div className={style.information}>
                    <ClubHeading
                        name={data.name} 
                        averageRating={data.ratings.averageRating} 
                    />
                    <WrapperElement>
                        <Address
                            {...data.address} 
                        />
                        <QuickActions
                            maps={data.maps}
                            favorite={data.isFavorite}
                            clubId={data.clubId}
                        />
                        { (isClosed(data.openings.season, data.openings.serverDate) || data.openings.temporaryClosure) && 
                            <NavigationMenu tailoredStyle={{backgroundColor: "var(--warning)"}} >
                                <SeasonalClosure 
                                    openingSeason={data.openings.season}
                                    serverDate={data.openings.serverDate}
                                />
                            </NavigationMenu>
                        }
                        { (data.openings.temporaryClosure !== null) &&
                            <NavigationMenu tailoredStyle={{backgroundColor: "var(--warning)"}} >
                                <TemporaryClosure 
                                    temporaryClosure={data.openings.temporaryClosure} 
                                    serverDate={data.openings.serverDate}
                                />
                            </NavigationMenu>
                        }
                    </WrapperElement>
                    <FeaturedEvent
                        featuredEvent={data.featuredEvent}
                        clubId={data.clubId}
                    />
                    <WrapperElement>
                        <div className={style.openings}>
                            <OpeningSeason
                                openingSeason={data.openings.season} 
                            />
                            <OpeningHours
                                hours={data.openings.hours} 
                            />
                        </div>
                    </WrapperElement>
                    <Services
                        services={data.services} 
                    />
                    <div className={style.otherInfo}>
                        <MusicGenres
                            musicGenres={data.musicGenres}
                        />
                        <DressCode
                            dressCode={data.dressCode} 
                        />
                    </div>
                    <Description
                        description={data.description} 
                    />
                    <WrapperElement>
                        <Ratings
                            ratings={data.ratings} 
                        />
                        <Reviews
                            reviews={data.reviews} 
                            hasMoreReviewsToLoad={data.hasMoreReviewsToLoad} 
                            clubId={data.clubId}
                            userReview={data.userReview}
                        />
                    </WrapperElement>
                </div>
                <div className={style.price}>
                    <DesktopPriceBar
                        prices={data.prices} 
                        clubId={data.clubId} 
                    />
                    <MobilePriceBar
                        prices={data.prices} 
                        clubId={data.clubId} 
                    />
                </div>
            </div>
        </>
    )
}
