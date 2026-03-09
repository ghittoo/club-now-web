# Glossario - Club Now

Dizionario completo dei termini tecnici e di business utilizzati nel progetto Club Now.

## Termini di Business

### Club
Locale notturno registrato sulla piattaforma. Ogni club ha una pagina dedicata con informazioni, foto, orari, prezzi e recensioni.

### Club Owner
Proprietario o gestore di un club. Ha accesso a un'area riservata (`/account/owner`) per gestire la presenza online del locale.

### Event (Evento)
Serata o evento organizzato da un club in una data specifica. Include dettagli come line-up DJ, tema, orari e prezzi d'ingresso.

### User (Utente Finale)
Persona che utilizza la piattaforma per scoprire club ed eventi. Ha accesso a funzionalità di ricerca, preferiti e recensioni.

### Rating
Valutazione numerica (es. 1-5 stelle) che un utente può assegnare a un club o evento.

### Review (Recensione)
Commento testuale scritto da un utente per descrivere la propria esperienza in un club.

### Favorite (Preferito)
Club o evento salvato dall'utente nella propria lista personale per accesso rapido.

### Search Query
Insieme di parametri utilizzati per filtrare club ed eventi (città, genere musicale, dress code, prezzo, ecc.).

### Price Card
Informazioni sui prezzi di ingresso per un club o evento specifico, inclusi eventuali pacchetti o sconti.

### Opening Hours (Orari di Apertura)
Giorni e orari in cui un club è operativo.

### Dress Code
Requisiti di abbigliamento richiesti per l'ingresso in un club (es. elegante, casual, no sneakers).

### Music Genre (Genere Musicale)
Tipo di musica prevalente in un club o evento (es. House, Techno, Hip-Hop, Commercial).

### Service (Servizio)
Caratteristica o servizio offerto dal club (es. parcheggio, guardaroba, cocktail bar, tavoli VIP).

---

## Termini Tecnici

### Next.js
Framework React per la creazione di applicazioni web con rendering server-side e statico. Club Now utilizza la versione 15 con App Router.

### App Router
Sistema di routing di Next.js basato su file system all'interno della cartella `src/app`. Supporta layout nidificati e Route Groups.

### Server Components
Componenti React che vengono renderizzati esclusivamente sul server, riducendo il JavaScript inviato al client e migliorando le performance.

### Client Components
Componenti React che richiedono interattività lato client (event handlers, hooks come `useState`). Devono essere marcati con `"use client"`.

### Middleware
Funzione che intercetta ogni richiesta HTTP prima che raggiunga la pagina, utilizzata per autenticazione e i18n routing.

### Route Group
Directory tra parentesi (es. `(account-pages)`) che organizza routes senza influenzare l'URL path.

### Dynamic Route
Route con parametri dinamici, indicate da parentesi quadre (es. `/club/[id]`).

### TypeScript
Superset di JavaScript con tipizzazione statica, utilizzato in tutto il progetto per maggiore sicurezza e manutenibilità.

### Tailwind CSS
Framework CSS utility-first che permette di stilizzare componenti direttamente nel markup con classi predefinite.

### Lambda Function
Funzione serverless eseguita su AWS Lambda. Club Now utilizza Lambda per il backend REST API.

### Serverless
Architettura in cui il backend scala automaticamente in base al carico, senza gestione manuale di server.

### Function URL
Endpoint HTTPS dedicato per invocare una Lambda function direttamente, senza necessità di API Gateway.

### Cloudflare R2
Servizio di object storage compatibile con AWS S3, utilizzato per archiviare immagini e asset statici.

### Vercel
Piattaforma di hosting e deployment per applicazioni Next.js, utilizzata per il frontend di Club Now.

### Edge Network
Rete di server distribuiti geograficamente che servono contenuti dall'edge più vicino all'utente, riducendo latenza.

### CI/CD (Continuous Integration/Continuous Deployment)
Processo automatico di testing e deployment. Ogni push su `main` attiva un deploy automatico su Vercel.

### JWT (JSON Web Token)
Standard per la creazione di token di accesso che contengono informazioni sull'utente in formato JSON firmato.

### Session Token
Token memorizzato in un cookie `httpOnly` che identifica la sessione autenticata dell'utente.

### Cookie
Dato memorizzato nel browser dell'utente. Club Now usa cookies per gestire la sessione (`token`) e le preferenze (locale).

### i18n (Internationalization)
Processo di adattamento di un'applicazione per supportare diverse lingue e regioni.

### Locale
Codice che identifica una lingua/regione (es. `it` per Italiano, `en` per Inglese).

### next-intl
Libreria per gestire l'internazionalizzazione in Next.js, con supporto per routing multilingua e traduzioni.

---

## Acronimi e Abbreviazioni

### API
**Application Programming Interface** - Interfaccia che permette la comunicazione tra frontend e backend.

### AWS
**Amazon Web Services** - Suite di servizi cloud utilizzata per il backend (Lambda, potenzialmente RDS/DynamoDB).

### CDN
**Content Delivery Network** - Rete per la distribuzione rapida di contenuti statici (immagini, CSS, JS).

### CORS
**Cross-Origin Resource Sharing** - Meccanismo di sicurezza per permettere richieste da domini diversi.

### CSRF
**Cross-Site Request Forgery** - Attacco che forza l'utente a eseguire azioni non volute su un sito autenticato.

### CSS
**Cascading Style Sheets** - Linguaggio per la definizione dello stile di pagine web.

### DOM
**Document Object Model** - Rappresentazione ad albero del documento HTML manipolabile via JavaScript.

### ERD
**Entity-Relationship Diagram** - Diagramma che rappresenta entità e relazioni in un database.

### GDPR
**General Data Protection Regulation** - Regolamento europeo sulla protezione dei dati personali.

### HTML
**HyperText Markup Language** - Linguaggio di markup per la creazione di pagine web.

### HTTP/HTTPS
**HyperText Transfer Protocol (Secure)** - Protocollo per la trasmissione di dati sul web.

### JSON
**JavaScript Object Notation** - Formato leggero per lo scambio di dati.

### KPI
**Key Performance Indicator** - Metrica utilizzata per misurare il successo di obiettivi specifici.

### MAU
**Monthly Active Users** - Numero di utenti unici attivi in un mese.

### MVP
**Minimum Viable Product** - Versione base del prodotto con le funzionalità essenziali.

### R2
Cloudflare R2 - Object storage compatibile S3.

### REST
**REpresentational State Transfer** - Stile architetturale per API basate su HTTP.

### S3
**Simple Storage Service** - Servizio di object storage di AWS.

### SEO
**Search Engine Optimization** - Ottimizzazione per i motori di ricerca.

### SSR
**Server-Side Rendering** - Rendering delle pagine sul server invece che solo sul client.

### TTFB
**Time To First Byte** - Tempo necessario per ricevere il primo byte di risposta dal server.

### UGC
**User Generated Content** - Contenuti creati dagli utenti (es. recensioni).

### UI
**User Interface** - Interfaccia grafica con cui l'utente interagisce.

### URL
**Uniform Resource Locator** - Indirizzo web di una risorsa.

### UX
**User Experience** - Esperienza complessiva dell'utente nell'uso del prodotto.

### WCAG
**Web Content Accessibility Guidelines** - Linee guida per l'accessibilità web.

---

## Entità TypeScript Principali

### AccountStatus
Interfaccia che rappresenta lo stato della sessione utente, include il ruolo (0=User, 1=Owner).

### ClubData
Oggetto contenente tutti i dati di un club (nome, indirizzo, descrizione, rating, servizi, ecc.).

### ClubCardData
Versione ridotta di `ClubData` utilizzata per le card nelle liste di ricerca.

### EventData
Oggetto completo di un evento con data, orario, line-up, club ospitante, prezzi.

### RatingAndReview
Coppia rating numerico + testo della recensione.

### SearchQueryData
Parametri di ricerca (città, genere musicale, fascia di prezzo, ecc.).

### PriceData
Informazioni su un singolo prezzo (valore, valuta, descrizione).

### ImagePresignedUrl
URL temporaneo firmato per l'upload sicuro di immagini su R2/S3.

---

*Questo glossario è un documento vivente e verrà aggiornato con l'evoluzione del progetto.*
