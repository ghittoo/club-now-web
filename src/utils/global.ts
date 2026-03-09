export class URLs {
    private static readonly Domain = "club-now-web.vercel.app"

    private static readonly Frontend = `https://${this.Domain}`

    private static readonly Backend = {
        production: "https://hlhlj37xgbef6e5stpktztrrai0cuglz.lambda-url.eu-central-1.on.aws",
        testing: "https://kbmkuieiegzpqtfmzwlfr4mlj40xgqco.lambda-url.eu-central-1.on.aws",
    } as const

    private static readonly Assets = {
        production: `${this.Frontend}/Assets`,
    } as const

    /**
     * Webapp domain
     */
    public static readonly domain = this.Domain

    /**
     * Public frontend url
     */
    public static readonly frontend = this.Frontend

    /**
     * Url di aws lambda, da utilizzare per comporre gli endpont delle chiamate
     */
    public static readonly backend = this.Backend.production

    /**
     * Url del bucket r2 di cloudflare, da utilizzare per comporre gli url degli assets
     */
    public static readonly assets = this.Assets.production
}

/**
 * Numero di millisecondi che devono passare tra i ri-invii del condice di verifica tramite 
 * email. 
 * Attualemtne impostato a 60 secondi ma subito cliccabile appena si apre la pagina per 
 * inserire il codice di verifica.
 */
export const resendVerificationCodeInterval = 60000

/**
 * Numero di card che vengono richieste al server ogni volta che l'utente scrolla (questo numero è 
 * usato solo per effettuare dei controlli e non per cambiare il numero di dati richiesti al server).
 */
export const requestedClubCardPerFetch = 12
export const requestedEventCardPerFetch = 10
export const requestedFavoriteCardPerFetch = 4
export const requestedRatingsAndReviewsPerFetch = 4
export const requestedManageEventCardPerFetch = 10

/**
 * Final registration step that needs to be completed in order to verify the account
 */
export const finalRegistrationStep = 5

/**
 * References for legal pages
 */
export const termsOfServicePage = "https://www.iubenda.com/termini-e-condizioni/44360656"
export const privacyPolicyPage = "https://www.iubenda.com/privacy-policy/44360656/full-legal"
export const cookiePolicyPage = "https://www.iubenda.com/privacy-policy/44360656/cookie-policy"