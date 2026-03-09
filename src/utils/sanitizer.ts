import SearchQueryData from "@/types/SearchQueryData"
import DOMPurify from "isomorphic-dompurify"

/**
 * Permette di sanificare qualsiasi stringa grezza che viene passata in input 
 * tramite la libreria esterna DOMPurify
 */
export default function sanitizeString(unsanitizedString: string): string{

    const safeString = DOMPurify.sanitize(unsanitizedString, {
        ALLOWED_TAGS: []
    })

    return safeString.trim()
}

/**
 * Sanifica la search query
 */
export function sanitizeSearchQuery(unsanitizedSearchQuery: SearchQueryData): SearchQueryData{
    const safeSearchQuery: SearchQueryData = {...unsanitizedSearchQuery}

    for (const [key, value] of Object.entries(safeSearchQuery)) {
        safeSearchQuery[key] = (typeof value === "string") 
            ? sanitizeString(value) 
            : value
    }

    return safeSearchQuery
}