import { NextResponse } from 'next/server'
import { URLs } from './utils/global'
import { deleteToken, getToken } from './utils/actions_authentication'
import AccountStatus from './types/Account/Status/AccountStatus'
import createMiddleware from 'next-intl/middleware'
import { routing } from './i18n/routing'

// const api_verifyToken = `${URLs.backend}/api/Account/ValidateSessionId`

// async function verifyToken(): Promise<AccountStatus> {
//     const token = await getToken()

//     const response = await fetch(api_verifyToken, {
//         method: 'GET',
//         headers: {
//             'Accept': 'application/json',
//             'Authorization': token
//         }
//     })

//     if (response.ok) {
//         return await response.json()

//         /**
//          * Token manomesso o scaduto
//          */
//     } else if (response.status === 401) {
//         await deleteToken()
//         throw new Error("Token rigged or expired")

//         /**
//          * Tutti gli altri casi
//          */
//     } else {
//         await deleteToken()
//         throw new Error("An error occurred during the token verification")
//     }
// }

// async function ProtectAccountPages(pathname, request, locale) {
//     /**
//      * Gestione dell'utente senza token
//      */
//     if (request.cookies.get("token") === undefined) {
//         /**
//          * L'utente senza token può stare sulle pagine di autenticazione
//          */
//         if (authenticationPages.find(path => pathname === path)) {
//             return

//             /**
//              * Se arriva nell'else significa che è su pagine per cui è richiesta l'autenticazione 
//              */
//         } else {
//             return NextResponse.redirect(new URL(`/${locale}/account/login`, request.url))
//         }
//     }

//     /**
//      * Gestione dell'utente con il token
//      */
//     try {
//         const status = await verifyToken()

//         if (status.role === 0) {
//             /**
//              * Redirect alla userPage se lo user è sulle pagine di autenticazione 
//              */
//             if (authenticationPages.find(path => pathname === path)) {
//                 return NextResponse.redirect(new URL('/account/user', request.url))

//                 /**
//                  * Redirect alla userPage se lo user è sulle pagine dell'owner 
//                  */
//             } else if (pathname.startsWith("/account/owner")) {
//                 return NextResponse.redirect(new URL('/account/user', request.url))
//             }

//         } else if (status.role === 1) {
//             /**
//              * Redirect alla ownerPage se l'owner è sulle pagine di autenticazione
//              */
//             if (authenticationPages.find(path => pathname === path)) {
//                 return NextResponse.redirect(new URL('/account/owner', request.url))

//                 /**
//                  * Redirect alla ownerPage se l'owner è sulle pagine dello user
//                  */
//             } else if (pathname.startsWith("/account/user")) {
//                 return NextResponse.redirect(new URL('/account/owner', request.url))
//             }
//         }

//         /**
//          * Controlli superati, l'utente può rimanre sulla pagina attuale
//          */
//         return

//     } catch {
//         if (!authenticationPages.find(path => pathname === path)) {
//             return NextResponse.redirect(new URL('/account/login', request.url))
//         }
//     }
// }

const handleI18nRouting = createMiddleware(routing)

export default async function middleware(request) {
    const { pathname } = request.nextUrl
    const response = handleI18nRouting(request)
    const locale = response.headers.get('x-middleware-request-x-next-intl-locale') ?? routing.defaultLocale

    // strip leading /{locale}
    const localizedPrefix = `/${locale}`
    const normalizedPath = pathname.startsWith(localizedPrefix)
        ? pathname.slice(localizedPrefix.length) || '/'
        : pathname

    /**
     * Gestione delle pagine per cui serve l'autenticazione
     */
    // if (normalizedPath.startsWith("/account")) {
    //     const guardResponse = await ProtectAccountPages(normalizedPath, request, locale)
    //     if (guardResponse) return guardResponse
    // }

    return response
}

export const config = {
    // Match all pathnames except for
    // - … if they start with `/api`, `/trpc`, `/_next` or `/_vercel`
    // - … the ones containing a dot (e.g. `favicon.ico`)
    matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)"
}

/**
 * Pagine dedicate all'autenticazione, ossia login, registrazione e reset della password
 */
// const authenticationPages = [
//     "/account/login",
//     "/account/reset-password",
//     "/account/user/register",
//     "/account/owner/register",
// ]