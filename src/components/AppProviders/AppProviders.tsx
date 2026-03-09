import { ErrorBannerProvider } from "./providers/ErrorBannerProvider"
import { InfoBannerProvider } from "./providers/InfoBannerProvider"

export default function AppProviders({children}){
    return(
        <ErrorBannerProvider>
            <InfoBannerProvider>
                {children}
            </InfoBannerProvider>
        </ErrorBannerProvider>
    )
}