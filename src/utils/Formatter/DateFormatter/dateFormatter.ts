/**
 * Permette di convertire una data dal formato standard ISO 8601 YYYY-MM-DD 
 * nel fomrato DD/MM/YYYY o MM/DD/YYYY a seconda delle preferenze del dispositivo.
 * 
 * Se la stringa arriva in formato ISO completo permette anche di adattare il fuso 
 * orario da quello UTC della rawDate (impostato dal server) a quello del dispositivo.
 */
export function dateFormatter(rawDate: string): string{
    const date = new Date(rawDate)

    return date.toLocaleDateString(undefined, {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
    })
}