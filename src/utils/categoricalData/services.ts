import ServiceData from "@/types/CategoricalData/ServiceData"

export const services: ServiceData[] = [
    {
        id: "n56F6ayoHc8YcYiXjaHq",
        name: "Parcheggio"
    },
    {
        id: "WJVynf1Kf7A3h4Ccw83v",
        name: "Guardaroba"
    },
    {
        id: "WL83dSZM994PUwHBggbd",
        name: "Cocktail bar"
    },
    {
        id: "Fw1emn3WsGss3KvmRtEO",
        name: "Narghilè"
    },
    {
        id: "VCeIzEb8Q1xYkePxsw9P",
        name: "Sala fumatori"
    },
    {
        id: "HypF3qQPhQjJIf7muk7q",
        name: "Privè"
    },
    {
        id: "TH8Aj3A8yPIN0loTSZHh",
        name: "Lounge"
    },
    {
        id: "bjj4PG5Qy37DnBJiQyTs",
        name: "Tavoli"
    },
    {
        id: "t1zSYHuL1YW5vJX2rKM7",
        name: "DJ set"
    },
    {
        id: "5F8gIqToEcdZRTtsUf4G",
        name: "Ristorazione"
    },
    {
        id: "XlrNdY6uGmhMQAIvPCOv",
        name: "Foto/Video"
    },
    {
        id: "pCyODTZxPr9mnV8vyrFd",
        name: "Wi-Fi"
    },
    {
        id: "ttSMwCUexZJudqYNjiVg",
        name: "Transfer"
    }
]

export const serviceMap = new Map(services.map(item => [item.id, item]))