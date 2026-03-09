"use client"

import AccountStatus from "@/types/Account/Status/AccountStatus"
import { deleteToken, getToken } from "./actions_authentication"
import { URLs } from "./global"

const api_verifyToken = `${URLs.backend}/api/Account/ValidateSessionId`

export async function getAccountStatus(): Promise<AccountStatus | null> {
    const token = await getToken()

    if (!token){
        return null
    }

    const response = await fetch(api_verifyToken, {
        method: 'GET', 
        headers: { 
            'Accept': 'application/json',
            'Authorization': token
        }
    })

    if(response.ok){
        return await response.json()

    } else if(response.status === 401){ // token manomesso o scaduto
        await deleteToken()
        throw new Error("Token rigged or expired")

    } else { // tutti gli altri casi
        await deleteToken()
        throw new Error("An error occurred during the token verification")
    }
}