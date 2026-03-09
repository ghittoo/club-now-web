# Struttura del Progetto (Project Structure)

Panoramica dell'organizzazione dei file e delle cartelle nella codebase.

## Directory Principali

### `/docs`
Contiene tutta la documentazione tecnica del progetto (questi file).

### `src/app`
Cuore dell'applicazione Next.js (App Router).
- **`[locale]/`**: Root dinamica per la gestione multilingua. Tutto il contenuto visibile risiede qui.
  - **`(account-pages)`**: Route Group per pagine legate all'account (Login, Register, Dashboard).
  - **`(club-page)` / `(events-page)`**: Pagine di dettaglio.
  - **`layout.tsx`**: Layout principale che avvolge l'app.
  - **`page.tsx`**: La Home Page.

### `src/components`
Componenti React riutilizzabili (Button, Card, Input, Navbar, etc.).
Organizzati per funzionalità o granularità atomica.

### `src/i18n`
Configurazione di `next-intl`.
- **`routing.ts`**: Definisce i locale supportati (`en`, `it`) e le regole di routing.
- **`navigation.ts`**: Wrapper per i link di navigazione multilingua.

### `src/utils`
Funzioni di utilità e configurazioni globali.
- **`global.ts`**: Costanti globali, URL del backend e configurazioni di business logic.
- **`actions_authentication.ts`**: Server Actions o helper per gestire chiamate di auth.

### `src/types`
Definizioni dei tipi TypeScript condivisi.
- **`Account/`**, **`Club/`**, **`Event/`**: Modelli dati che rispecchiano le entità del database/API.

### Root Files
- **`middleware.ts`**: Gestisce sicurezza e i18n per ogni richiesta.
- **`next.config.mjs`**: Configurazione del framework Next.js.
- **`package.json`**: Dipendenze e script npm.
