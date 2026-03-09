import { SearchCity } from "@/types/SearchCity"
import { URLs } from "./global"

export const GuidedSearch: Record<string, SearchCity> = {
    "milan": {
        name: {
            en: "Milan",
            it: "Milano",
        },
        image: {
            url: `${URLs.assets}/Places/milan.jpg`,
            attribution: '<a href="https://commons.wikimedia.org/wiki/File:Milano,_Duomo_with_Milan_Cathedral_and_Galleria_Vittorio_Emanuele_II,_2016.jpg"> © Steffen Schmitz (Carschten) / Wikimedia Commons / CC BY-SA 4.0</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a>, via Wikimedia Commons',            
        }
    },
    "rome": {
        name: {
            en: "Rome",
            it: "Roma",
        },
        image: {
            url: `${URLs.assets}/Places/rome.jpg`,
            attribution: '<a href="https://commons.wikimedia.org/wiki/File:Rom_(IT),_Kolosseum_--_2024_--_0610.jpg">© Anil Öztas</a>, <a href="https://creativecommons.org/licenses/by/4.0">CC BY 4.0</a>, via Wikimedia Commons',
        }
    },
    "piacenza": {
        name: {
            en: "Piacenza",
            it: "Piacenza",
        },
        image: {
            url: `${URLs.assets}/Places/piacenza.jpg`,
            attribution: '<a href="https://commons.wikimedia.org/wiki/File:Piazza_Cavalli_vista_aerea.jpg">Luca Gionelli</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a>, via Wikimedia Commons',
        }
    },
    "catania": {
        name: {
            en: "Catania",
            it: "Catania",
        },
        image: {
            url: `${URLs.assets}/Places/catania.jpg`,
            attribution: '<a href="https://commons.wikimedia.org/wiki/File:Catania_vista_dall%27alto_e_il_vulcano_Etna_a_sovrastarla.jpg">Dariolp83</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a>, via Wikimedia Commons',
        }
    },
    "versilia": {
        name: {
            en: "Versilia",
            it: "Versilia",
        },
        image: {
            url: `${URLs.assets}/Places/versilia.jpg`,
            attribution: '<a href="https://commons.wikimedia.org/wiki/File:Versilia.jpg">Nicol Fava</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0">CC BY-SA 3.0</a>, via Wikimedia Commons',
        }
    },
} as const