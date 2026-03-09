"use client"

import Image from "next/image"
import style from "../ActionElement.module.css"
import tailoredStyle from "./ActionElementLogout.module.css"
import { URLs } from "@/utils/global"
import { deleteToken, getToken } from "@/utils/actions_authentication"
import { useRouter } from "@/i18n/navigation"

// const api_logout = `${URLs.backend}/api/Account/Logout`

// async function logout(): Promise<void> {
//     const token = await getToken()

//     const response = await fetch(api_logout, {
//         method: 'DELETE', 
//         headers: { 
//             'Accept': 'application/json',
//             'Authorization': token
//         }
//     })

//     if(response.ok){
//         return

//     } else {
//         throw new Error(`${response.status}, ${response.statusText}`)
//     }
// }

export default function ActionElementLogout() {
    const router = useRouter()

    return (
        <button
            className={style.element}
            onClick={async () => {
                // await logout()
                // await deleteToken()
                router.push("/")
            }}
        >
            <Image
                src={`${URLs.assets}/Icons/logout-red.svg`}
                width={16}
                height={16}
                alt="Action Logout"
            />
            <p className={tailoredStyle.text}>Logout</p>
        </button>
    )
}