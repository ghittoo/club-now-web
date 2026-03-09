"use client"

import { createContext, useState, useContext } from 'react'

const InfoBannerContext = createContext()

export function InfoBannerProvider({ children }) {
    const [infoBannerMessage, setInfoBannerMessage] = useState(false)

    return (
        <InfoBannerContext.Provider value={{ infoBannerMessage, setInfoBannerMessage }}>
            {children}
        </InfoBannerContext.Provider>
    )
}

export function useInfoBanner() {
    return useContext(InfoBannerContext)
}