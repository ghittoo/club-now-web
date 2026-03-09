import { getRequestConfig } from 'next-intl/server'
import { hasLocale } from 'next-intl'
import { routing } from './routing'
 
export default getRequestConfig(async ({requestLocale}) => {
    const requested = await requestLocale
    const locale = hasLocale(routing.locales, requested)
        ? requested
        : routing.defaultLocale

    const homePage = await import(`../messages/homePage/${locale}.json`)
    const clubPage = await import(`../messages/clubPage/${locale}.json`)
    const searchPage = await import(`../messages/searchPage/${locale}.json`)
    const header = await import(`../messages/header/${locale}.json`)
    const footer = await import(`../messages/footer/${locale}.json`)
    const language = await import(`../messages/more/language/${locale}.json`)
    const contactUs = await import(`../messages/more/support/contactUs/${locale}.json`)
    const faqs = await import(`../messages/more/support/faqs/${locale}.json`)

    return {
        locale,
        messages: {
            ...homePage,
            ...clubPage,
            ...searchPage,
            ...header,
            ...footer,
            ...language,
            ...contactUs,
            ...faqs
        }
    }
})