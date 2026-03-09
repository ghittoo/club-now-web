import style from "./GhostClub.module.css"
import ClubHeading from "../ClubHeading/ClubHeading"
import Description from "../Description/Description"
import ClaimClub from "./ClaimClub/ClaimClub"
import Address from "../Address/Address"
import QuickActions from "../QuickActions/QuickActions"
import WrapperElement from "@/components/WrapperElement/WrapperElement"
import Ratings from "../Ratings/Ratings"
import Reviews from "../Reviews/Reviews"
import GhostImage from "./GhostImage/GhostImage"
import GhostDekstopMapsBar from "./GhostDekstopMapsBar/GhostDekstopMapsBar"
import GhostMobileMapsBar from "./GhostMobileMapsBar/GhostMobileMapsBar"
import ReportElement from "./ReportElement/ReportElement"
import GhostClubData from "@/types/Club/GhostClubData"
import { URLs } from "@/utils/global"

interface GhostClubProps{
    data: GhostClubData
}

export default function GhostClub({data}: GhostClubProps){
    return(
        <>
            <GhostImage image={
                    (data.images === null)
                        ? `${URLs.assets}/Placeholders/interrupted-registration-placeholder.png`
                        : data.images[0]
                } 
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
                    </WrapperElement>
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
                    <Description
                        description={data.description} 
                    />
                    <ClaimClub />
                    <ReportElement />
                </div>
                <div className={style.price}>
                    <GhostDekstopMapsBar 
                        mapsData={data.maps} 
                    />
                    <GhostMobileMapsBar
                        mapsData={data.maps}
                    />
                </div>
            </div>
        </>
    )
}
