import DressCodeData from "@/types/CategoricalData/DressCodeData"
import { JSX } from "react"

export const dressCode: DressCodeData[] = [
    {
        id: "NUW6vkrGOBQOke1lzohq",
        name: "Casual"
    },
    {
        id: "EUQ3kNn13NbaPVoL8LJJ",
        name: "Elegant"
    }
]

export const dressCodeMap = new Map(dressCode.map(item => [item.id, item]))

export default function getDressCodeOptions(): JSX.Element {
    return(
        <>
            <option value="-1" disabled>Select the dress code</option>
            {
                dressCode.map((gender, idx) => 
                    <option value={gender.id} key={idx} >
                        {gender.name}
                    </option>
                )
            }
        </>
    )
}