import MusicGenreData from "@/types/CategoricalData/MusicGenreData"

export const musicGenres: MusicGenreData[] = [
    {
        id: "EkHmYdvUHNfjz54o7pTT",
        name: "Pop"
    },
    {
        id: "3Rx7HEWPmcoXFGJmraUj",
        name: "Hip-Hop"
    },
    {
        id: "guLyObD7xqySYHEgHDPW",
        name: "Trap"
    },
    {
        id: "EJ4sneAolQiEFJyCdc1E",
        name: "Reggaetton"
    },
    {
        id: "cR1PFYA7imNbA6qpw0Jk",
        name: "Latin american"
    },
    {
        id: "GEw51Hj8JbwP91yCKAsi",
        name: "Techno"
    }
]

export const musicGenreMap = new Map(musicGenres.map(item => [item.id, item]))