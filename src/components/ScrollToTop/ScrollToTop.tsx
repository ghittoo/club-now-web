"use client"

import { useEffect } from "react"

/**
 * Quando la pagina viene aperta fa uno scroll per riportare il viewport all'inizio
 */
export default function ScrollToTop(){
    useEffect(() => {
        window.scrollTo(0, 0)
    }, [])

    return null
}