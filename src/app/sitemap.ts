import { ClubId } from '@/types/ClubIdAndTimestamp'
import { URLs } from '@/utils/global'
import { GuidedSearch } from '@/utils/guidedSearch'
import type { MetadataRoute } from 'next'

// const api_getClubIds = `${URLs.backend}/api/Club/VerifiedClubsIds`

// async function getClubIds(): Promise<ClubId[]> {
//     try {
//         const response = await fetch(api_getClubIds, {
//             method: 'GET',
//             headers: {
//                 'Accept': 'application/json'
//             },
//         })

//         if (response.ok) {
//             return await response.json() as ClubId[]

//         } else {
//             throw new Error(`${response.status}, ${response.statusText}`)
//         }

//     } catch (error) {
//         throw error
//     }
// }

// async function getClubs(): Promise<MetadataRoute.Sitemap> {
//     const clubIds = await getClubIds()

//     return clubIds.map(clubId => (
//         {
//             url: `${URLs.frontend}/club/${clubId}`,
//             changeFrequency: 'always',
//             priority: 1,
//             alternates: {
//                 languages: {
//                     en: `${URLs.frontend}/club/${clubId}`,
//                     it: `${URLs.frontend}/it/club/${clubId}`
//                 },
//             },
//         }
//     ))
// }

// function getGuidedSearch(): MetadataRoute.Sitemap {
//     return Object.keys(GuidedSearch).map(city => (
//         {
//             url: `${URLs.frontend}/search/${city}`,
//             changeFrequency: 'always',
//             priority: 1,
//             alternates: {
//                 languages: {
//                     en: `${URLs.frontend}/search/${city}`,
//                     it: `${URLs.frontend}/it/search/${city}`
//                 },
//             },
//         }
//     ))
// }

// export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
//     const clubs = await getClubs()
//     const guidedSearch = getGuidedSearch()

//     return [
//         {
//             url: URLs.frontend,
//             changeFrequency: 'always',
//             priority: 1,
//             alternates: {
//                 languages: {
//                     en: URLs.frontend,
//                     it: `${URLs.frontend}/it`
//                 },
//             },
//         },
//         ...clubs,
//         ...guidedSearch,
//     ]
// }

const clubIds = [
    "aaa",
    "aab",
    "aac",
    "aaf",
    "aae",
    "aaf",
    "aag",
    "aah",
    "aai"
]

function getClubs(): MetadataRoute.Sitemap {
    return clubIds.map(clubId => (
        {
            url: `${URLs.frontend}/club/${clubId}`,
            changeFrequency: 'always',
            priority: 1,
            alternates: {
                languages: {
                    en: `${URLs.frontend}/club/${clubId}`,
                    it: `${URLs.frontend}/it/club/${clubId}`
                },
            },
        }
    ))
}

function getGuidedSearch(): MetadataRoute.Sitemap {
    return Object.keys(GuidedSearch).map(city => (
        {
            url: `${URLs.frontend}/search/${city}`,
            changeFrequency: 'always',
            priority: 1,
            alternates: {
                languages: {
                    en: `${URLs.frontend}/search/${city}`,
                    it: `${URLs.frontend}/it/search/${city}`
                },
            },
        }
    ))
}

export default function sitemap(): MetadataRoute.Sitemap {
    const clubs = getClubs()
    const guidedSearch = getGuidedSearch()

    return [
        {
            url: URLs.frontend,
            changeFrequency: 'always',
            priority: 1,
            alternates: {
                languages: {
                    en: URLs.frontend,
                    it: `${URLs.frontend}/it`
                },
            },
        },
        ...clubs,
        ...guidedSearch,
    ]
}