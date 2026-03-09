import CurrencyData from "@/types/CategoricalData/CurrencyData"
import { JSX } from "react"

export const currencies: CurrencyData[] = [
    {
        id: "U7RvngOBjXdVkUISbU81",
        name: "Euro",
        symbol: "€"
    },
    {
        id: "R9OM0qMoUznyrzlnU5sx",
        name: "Dollar",
        symbol: "$"
    },
    {
        id: "6Bdw1jXafTPmFJzqvOje",
        name: "Pound",
        symbol: "£"
    }
]

export const currencyMap = new Map(currencies.map(item => [item.id, item]))

export default function getCurrencies(): JSX.Element {
    return(
        <>
            {
                currencies.map((item, idx) => 
                    <option key={idx} value={item.id} >
                        {`${item.symbol} - ${item.name}`}
                    </option>
                )
            }
        </>
    )
}