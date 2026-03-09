import { days } from "@/utils/categoricalData/days"

export default class HoursData{ 
    day: string
    opening: string
    closure: string
    selected: boolean 

    static createEmpty(): HoursData[]{
        return [
            { day: days[0].id, opening: "23:00", closure: "04:00", selected: false },
            { day: days[1].id, opening: "23:00", closure: "04:00", selected: false },
            { day: days[2].id, opening: "23:00", closure: "04:00", selected: false },
            { day: days[3].id, opening: "23:00", closure: "04:00", selected: false },
            { day: days[4].id, opening: "23:00", closure: "04:00", selected: false },
            { day: days[5].id, opening: "23:00", closure: "04:00", selected: false },
            { day: days[6].id, opening: "23:00", closure: "04:00", selected: false }
        ] as HoursData[]
    }
}