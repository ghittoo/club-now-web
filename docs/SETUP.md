# Installazione e Setup (Setup Guide)

Questa guida spiega come configurare l'ambiente di sviluppo locale per **Club Now**.

## Prerequisiti
- **Node.js**: Versione 20.x o superiore (consigliato per Next.js 15).
- **npm**: Gestore pacchetti incluso in Node.js.

## 1. Installazione
Clona il repository (se non l'hai già fatto) e installa le dipendenze:

```bash
# Entra nella cartella del progetto
cd "app web"

# Installa le dipendenze
npm install
```

## 2. Configurazione Variabili d'Ambiente
Attualmente, le configurazioni critiche (API Endpoint, Domini) sono centralizzate in:
`src/utils/global.ts`

Non è necessario creare un file `.env.local` per l'avvio base, a meno che non vengano introdotte nuove librerie che lo richiedono esplicitamente.

## 3. Avvio in Sviluppo
Per avviare il server di sviluppo con supporto Turbopack (più veloce):

```bash
npm run dev
```
Il server sarà attivo su [http://localhost:3000](http://localhost:3000).

## 4. Build per Produzione
Per testare la build di produzione localmente:

```bash
# Crea la build ottimizzata
npm run build

# Avvia il server di produzione locale
npm start
```

## Strumenti Utili
- **Linting**: Esegui `npm run lint` per verificare la qualità del codice.
