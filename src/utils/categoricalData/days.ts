import DayData from "@/types/CategoricalData/DayData"

export const days: DayData[] = [
    {
        id: "HZqbYtHyyhB77052MNrT",
        name: "Monday"
    },
    {
        id: "DUSx7VTSpFZocTAwbZwI",
        name: "Tuesday"
    },
    {
        id: "Z4UBRR3zMQWg1DBUDqTQ",
        name: "Wednesday"
    },
    {
        id: "rIWTJcKSq8w2FmmGuvQ0",
        name: "Thursday"
    },
    {
        id: "objQQRL22N0RNgjjL3Nc",
        name: "Friday"
    },
    {
        id: "1x68SdcvwBEOmQNHObRy",
        name: "Saturday"
    },
    {
        id: "0sFHBda5mFdTVoyOVjkI",
        name: "Sunday"
    }
]

export const dayMap = new Map(days.map(item => [item.id, item]))