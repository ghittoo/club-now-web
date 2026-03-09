import "./globals.css"
import { roboto } from "@/font/font"
import AppProviders from "@/components/AppProviders/AppProviders"
import ErrorBanner from "@/components/ErrorBanner/ErrorBanner"
import InfoBanner from "@/components/InfoBanner/InfoBanner"
import Script from "next/script"

export const metadata = {
    title: "Club-Now",
    description: "Take your nights out to the next level",
    metadataBase: new URL('https://club-now.com'),
}

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <head>
                <meta charSet="utf-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
            </head>
            <body className={roboto.className}>
                <AppProviders>
                    {children}
                    <ErrorBanner />
                    <InfoBanner />
                </AppProviders>
            </body> 
        </html>
    )
}
