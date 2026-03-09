export const regex = {
    email: /\b[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}\b/m,
    password: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@\-$!%*?&])[A-Za-z\d@\-$!%*?&]{8,32}$/,
    verificationCode: /^\d{6}$/,
    name_surname: /^([\p{L}'][ \p{L}'-]*)+$/u,
    prices: /^\d+([.,]\d+)?$/,
    minimum_maximum_participants: /^\d+$/
}

/**
 * Campi della search query
 */
export const searchQueryKeys = new Set(["city", "country", "name", "date"])

/**
 * La dimensione massima dei documenti di verifica dei club è fissata a 10MB. 
 */
export const maxMediaSize = 10 * 1024 * 1024

/**
 * Numero minimo e massimo di foto che i proprietari dei club possono caricare.
 */
export const minimumClubPictures = 4
export const maximumClubPictures = 20

/**
 * Numero minimo e massimo di partecipanti per singola tipologia di ingresso.
 */
export const minimumParticipants = 1
export const maximumParticipants = 300

/**
 * Anno di nascita più vecchio consentito per registrarsi
 */
export const oldestAllowedBirthYear = 1940
