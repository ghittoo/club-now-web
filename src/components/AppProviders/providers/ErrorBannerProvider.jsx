"use client"

import { createContext, useState, useContext } from 'react'

const ErrorBannerContext = createContext()

export function ErrorBannerProvider({ children }) {
    const [errorBannerMessage, setErrorBannerMessage] = useState(false)

    return (
        <ErrorBannerContext.Provider value={{ errorBannerMessage, setErrorBannerMessage }}>
            {children}
        </ErrorBannerContext.Provider>
    )
}

export function useErrorBanner() {
    return useContext(ErrorBannerContext)
}