"use client"

import DeleteAccountPage from "@/components/DeleteAccountPage/DeleteAccountPage"
import { useEffect } from "react"

export default function Page(){
    useEffect(() => {
        document.title = "Delete your account"
    }, [])

    return(
        <DeleteAccountPage path="/account/owner/settings" />
    )
}

