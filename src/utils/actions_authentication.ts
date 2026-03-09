"use server"

import { cookies } from "next/headers"

export async function getToken(): Promise<string> {
    const cookie = await cookies()
    return cookie.get("token")?.value
}

export async function setToken(token: string): Promise<void> {
    const cookie = await cookies()
    cookie.set("token", token, {
        httpOnly: true, 
        // secure: true,
        // sameSite: "none"
    })
}

export async function deleteToken(): Promise<void> {
    const cookie = await cookies()
    cookie.delete("token")
}