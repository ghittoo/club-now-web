# Specifica Software (Software Specification)

## 1. Modello Dati (Data Model)
Il frontend utilizza interfacce TypeScript rigorose per la comunicazione con il Backend.

### 1.1 Entità Principali
Basato sulla struttura di `src/types`:

- **Account**:
  - `AccountStatus`: Definisce lo stato della sessione e il ruolo (User vs Owner).
  - Gestione token per l'autorizzazione API.

- **Club**:
  - Dati anagrafici del locale.
  - `ClubCardData`: Dati riassuntivi per le card nelle liste.
  - `ClubIdAndTimestamp`: Utilizzato probabilmente per paginazione o versioning.

- **Event**:
  - Dettagli dell'evento (data, orario, line-up).
  - Collegamento al Club ospitante.

- **Rating & Review**:
  - `RatingAndReview`: Modello per le recensioni utente (punteggio + testo).

- **Search**:
  - `SearchCity`: Modello per la selezione della città.
  - `SearchQueryData`: Parametri di filtro per le ricerche.

## 2. Interfacce e Comunicazione (API Integration)
Il frontend comunica con il backend tramite API REST.
Endpoint base (da `src/utils/global.ts`):
- **Production**: `https://hlhlj37xgbef6e5stpktztrrai0cuglz.lambda-url.eu-central-1.on.aws`
- **Testing**: `https://kbmkuieiegzpqtfmzwlfr4mlj40xgqco.lambda-url.eu-central-1.on.aws`

### Flusso di Autenticazione (`middleware.ts`)
1. Il middleware intercetta ogni richiesta (eccetto asset statici e API interne).
2. Verifica la presenza del cookie `token`.
3. Se presente, chiama `GET /api/Account/ValidateSessionId` sul backend.
4. In base al ruolo restituito (`0` = User, `1` = Owner):
   - **User**: Reindirizzato se tenta di accedere a `/account/owner/*` o pagine di login.
   - **Owner**: Reindirizzato se tenta di accedere a `/account/user/*` o pagine di login.
5. Se il token è invalido/scaduto (401), il token viene rimosso e l'utente reindirizzato al login.

## 3. Gestione Internazionalizzazione (i18n)
- Framework: `next-intl`.
- Struttura URL: `/{locale}/path`.
- Middleware: Gestisce automaticamente il rilevamento della lingua e il rewrite degli URL.
- Configurazione: Definita in `src/i18n/routing.ts` (router) e `next.config.mjs` (plugin).

## 4. Gestione Immagini e Asset
- **Dominio Asset**: `kitchen.club-now.com` (Cloudflare R2/S3 compliant).
- **Ottimizzazione**: Utilizzo di `next/image` con `unoptimized: true` (configurato in `next.config.mjs`) per compatibilità con host esterni o gestione custom.
- **Compressione**: Libreria `browser-image-compression` utilizzata lato client prima dell'upload (dedotto da `package.json`).
