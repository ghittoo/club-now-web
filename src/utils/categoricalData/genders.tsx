import GenderData from "@/types/CategoricalData/GendersData"
import { JSX } from "react"

export const genders: GenderData[] = [
    {
        id: "z47uDfUB0G2j8rFfGbla",
        name: "Man"
    },
    {
        id: "9DcjTwt0qoo2W0SNMhoC",
        name: "Woman"
    },
    {
        id: "iBgnQgEbmOV5RzqdOLNh",
        name: "Other"
    },
    {
        id: "ysFyhvv1riPrmbfQcV9W",
        name: "Not specified"
    }
]

export const genderMap = new Map(genders.map(item => [item.id, item]))

export default function getGenders(): JSX.Element {
    return(
        <>
            <option value="-1" disabled>Select your gender</option>
            {
                genders.map((gender, idx) => 
                    <option value={gender.id} key={idx} >
                        {gender.name}
                    </option>
                )
            }
        </>
    )
}