import { URLs } from "@/utils/global"
import { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: "Club-now",
        short_name: "Club-now",
        icons: [
            {
                src: `${URLs.assets}/manifest/icon-192.png`,
                type: "image/png",
                sizes: "192x192"
            },
            {
                src: `${URLs.assets}/manifest/icon-512.png`,
                type: "image/png",
                sizes: "512x512",
                purpose: "maskable"
            },
            {
                src: `${URLs.assets}/manifest/icon-512.png`,
                type: "image/png",
                sizes: "512x512"
            }
        ],
    }
}