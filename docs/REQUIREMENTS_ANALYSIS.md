# Analisi dei Requisiti (Requirements Analysis)

## 1. Introduzione e Obiettivi
**Club Now** è una piattaforma web progettata per connettere gli utenti della vita notturna con i proprietari di club e organizzatori di eventi. L'obiettivo principale è facilitare la scoperta di eventi, la gestione delle prenotazioni e la promozione dei locali.

### Obiettivi di Alto Livello
- **Per gli Utenti**: Semplificare la ricerca di serate, eventi e club nelle vicinanze o in città specifiche.
- **Per i Club Owner**: Fornire uno strumento potente per gestire la propria presenza online, promuovere eventi e analizzare il feedback dei clienti.
- **Scalabilità**: Garantire un'architettura in grado di gestire un alto numero di richieste (serverless backend).

## 2. Attori del Sistema (Actors)
Il sistema prevede due tipologie principali di utenti (come dedotto dalla logica di autenticazione e routing):

1. **User (Utente Finale)**
   - Cerca ed esplora club ed eventi.
   - Visualizza dettagli, prezzi e recensioni.
   - Può salvare preferiti e gestire il proprio account.
   - Accede tramite login/registrazione dedicati.

2. **Club Owner (Proprietario/Gestore)**
   - Gestisce la pagina del proprio club.
   - Pubblica e modifica eventi.
   - Monitora le statistiche e le recensioni.
   - Ha accesso a un'area riservata (`/account/owner`) con funzionalità amministrative.

## 3. Requisiti Funzionali
### 3.1 Gestione Account e Sicurezza
- **Autenticazione**: Login, Registrazione e Reset Password distinti per User e Owner.
- **Session Management**: Utilizzo di Token per la verifica della sessione (gestito via `middleware.ts`).
- **Protezione delle Rotte**: Reindirizzamento automatico in base al ruolo (es. un Owner non può accedere alle pagine User-only e viceversa).

### 3.2 Esplorazione e Ricerca (Lato User)
- **Home Page**: Ricerca di club ed eventi per città.
- **Listing**: Visualizzazione a card di eventi e club.
- **Dettagli**: Pagina dedicata per ogni evento/club con foto, descrizioni e prezzi.

### 3.3 Gestione Contenuti (Lato Owner)
- **Dashboard**: Pannello di controllo per i gestori.
- **Gestione Eventi**: Creazione (`ManageEvent`), modifica e cancellazione di eventi.
- **Analisi**: Visualizzazione di rating e recensioni ricevute.

## 4. Requisiti Non Funzionali
- **Performance**: Utilizzo di Next.js 15 con App Router e Server Components per un caricamento rapido e SEO-friendly.
- **Internazionalizzazione (i18n)**: Supporto multilingua nativo (tramite `next-intl`) con routing basato su prefisso locale (es. `/en/...`, `/it/...`).
- **Sicurezza**: Comunicazione HTTPS, gestione sicura dei token JWT, protezione CSRF implicita in Next.js.
- **Integrazione Cloud**: Backend su AWS Lambda per scalabilità on-demand; Assets su Cloudflare R2 (o compatibile S3) come indicato in `global.ts`.

---

## 5. Diagramma dei Casi d'Uso

```mermaid
graph TB
    User["👤 User<br/>(Utente Finale)"]
    Owner["👔 Club Owner<br/>(Gestore)"]
    System["🖥️ Sistema Club Now"]
    
    User --> UC1["UC-01: Registrazione User"]
    User --> UC2["UC-02: Login User"]
    User --> UC3["UC-03: Ricerca Club/Eventi"]
    User --> UC4["UC-04: Visualizza Dettagli Club"]
    User --> UC5["UC-05: Visualizza Dettagli Evento"]
    User --> UC6["UC-06: Aggiungi ai Preferiti"]
    User --> UC7["UC-07: Scrivi Recensione"]
    User --> UC8["UC-08: Visualizza Prezzi"]
    User --> UC9["UC-09: Elimina Account User"]
    
    Owner --> UC10["UC-10: Registrazione Owner"]
    Owner --> UC11["UC-11: Login Owner"]
    Owner --> UC12["UC-12: Gestisci Profilo Club"]
    Owner --> UC13["UC-13: Crea Evento"]
    Owner --> UC14["UC-14: Modifica Evento"]
    Owner --> UC15["UC-15: Elimina Evento"]
    Owner --> UC16["UC-16: Visualizza Analytics"]
    Owner --> UC17["UC-17: Carica Immagini"]
    Owner --> UC18["UC-18: Elimina Account Owner"]
    
    UC1 --> System
    UC2 --> System
    UC3 --> System
    UC4 --> System
    UC5 --> System
    UC6 --> System
    UC7 --> System
    UC8 --> System
    UC9 --> System
    UC10 --> System
    UC11 --> System
    UC12 --> System
    UC13 --> System
    UC14 --> System
    UC15 --> System
    UC16 --> System
    UC17 --> System
    UC18 --> System
```

### Descrizione Casi d'Uso Principali

#### UC-03: Ricerca Club/Eventi
**Attore**: User  
**Precondizione**: L'utente è sulla home page o sulla pagina di ricerca  
**Flusso Principale**:
1. L'utente seleziona una città dalla ricerca
2. Il sistema mostra una lista di club ed eventi nella città selezionata
3. L'utente può applicare filtri (genere musicale, servizi, data)
4. Il sistema aggiorna i risultati in tempo reale

**Postcondizione**: L'utente visualizza risultati filtrati

#### UC-13: Crea Evento
**Attore**: Club Owner  
**Precondizione**: L'owner è autenticato e nella dashboard  
**Flusso Principale**:
1. L'owner clicca su "Crea Nuovo Evento"
2. Compila il form (titolo, data, orari, line-up, prezzi)
3. Carica immagini dell'evento (con compressione automatica)
4. Conferma la creazione
5. Il sistema salva l'evento e lo pubblica

**Postcondizione**: Evento visibile agli utenti

---

## 6. User Stories

### Epic: Scoperta Eventi (User)

**US-01**: Ricerca per Città  
*As a* User,  
*I want to* selezionare una città dalla home page,  
*So that* posso vedere tutti i club ed eventi disponibili in quella località.

**Acceptance Criteria**:
- [ ] Dropdown con lista città supportate
- [ ] Ricerca testuale città con autocomplete
- [ ] Risultati caricati entro 2 secondi
- [ ] Almeno 12 card per pagina (infinite scroll)

---

**US-02**: Filtri Avanzati  
*As a* User,  
*I want to* filtrare eventi per genere musicale e data,  
*So that* trovo serate adatte ai miei gusti.

**Acceptance Criteria**:
- [ ] Filtri genere musicale (House, Techno, Hip-Hop, ecc.)
- [ ] Filtri data (oggi, questo weekend, prossimo mese)
- [ ] Combinazione multipla di filtri
- [ ] Risultati aggiornati real-time

---

**US-03**: Salva Preferiti  
*As a* User,  
*I want to* salvare club ed eventi nella mia lista preferiti,  
*So that* posso ritrovarli facilmente in seguito.

**Acceptance Criteria**:
- [ ] Icona cuore su ogni card
- [ ] Click per aggiungere/rimuovere dai preferiti
- [ ] Pagina dedicata `/account/user` con lista preferiti
- [ ] Persistenza dei preferiti tra sessioni

---

### Epic: Gestione Eventi (Owner)

**US-10**: Creazione Evento Rapida  
*As a* Club Owner,  
*I want to* creare un evento in meno di 3 minuti,  
*So that* posso pubblicare rapidamente nuove serate.

**Acceptance Criteria**:
- [ ] Form intuitivo e guidato
- [ ] Campi obbligatori minimi (titolo, data, orari)
- [ ] Upload multiplo immagini (max 10)
- [ ] Anteprima prima di pubblicare
- [ ] Salvataggio bozza automatico

---

**US-11**: Monitoraggio Performance  
*As a* Club Owner,  
*I want to* vedere quante persone hanno visualizzato il mio evento,  
*So that* posso valutare l'efficacia della promozione.

**Acceptance Criteria**:
- [ ] Dashboard con views per evento
- [ ] Rating medio visualizzato
- [ ] Numero di salvataggi nei preferiti
- [ ] Grafico andamento visualizzazioni

---

### Epic: Sicurezza e Privacy

**US-20**: Eliminazione Account  
*As a* User or Owner,  
*I want to* eliminare permanentemente il mio account,  
*So that* i miei dati vengano rimossi dal sistema.

**Acceptance Criteria**:
- [ ] Pulsante "Elimina Account" nelle impostazioni
- [ ] Conferma via email con codice verifica
- [ ] Cancellazione dati entro 30 giorni (GDPR)
- [ ] Messaggio di conferma eliminazione

---

## 7. Matrice di Tracciabilità

Questa tabella mappa i requisiti funzionali ai casi d'uso e ai componenti architetturali.

| ID Requisito | Descrizione | Caso d'Uso | Componente Frontend | Endpoint Backend |
|--------------|-------------|------------|---------------------|------------------|
| **RF-01** | Registrazione User | UC-01 | `/account/user/register` | `POST /api/Account/Register` |
| **RF-02** | Login User | UC-02 | `/account/login` | `POST /api/Account/Login` |
| **RF-03** | Ricerca Club | UC-03 | `/(home-search)/search/[city]` | `GET /api/Search/Clubs` |
| **RF-04** | Ricerca Eventi | UC-03 | `/(home-search)/search/[city]` | `GET /api/Search/Events` |
| **RF-05** | Dettagli Club | UC-04 | `/club/[id]` | `GET /api/Club/{id}` |
| **RF-06** | Dettagli Evento | UC-05 | `/events/[id]` | `GET /api/Event/{id}` |
| **RF-07** | Aggiungi Preferito | UC-06 | `FavoriteCard` component | `POST /api/Favorite/Add` |
| **RF-08** | Scrivi Recensione | UC-07 | `RatingAndReview` component | `POST /api/Review/Create` |
| **RF-09** | Visualizza Prezzi | UC-08 | `/prices/[clubId]` | `GET /api/Price/{clubId}` |
| **RF-10** | Registrazione Owner | UC-10 | `/account/owner/register` | `POST /api/Account/RegisterOwner` |
| **RF-11** | Login Owner | UC-11 | `/account/login` | `POST /api/Account/Login` |
| **RF-12** | Gestisci Club | UC-12 | `/account/owner` dashboard | `PUT /api/Club/Update` |
| **RF-13** | Crea Evento | UC-13 | `ManageEventCard` component | `POST /api/Event/Create` |
| **RF-14** | Modifica Evento | UC-14 | `ManageEventCard` component | `PUT /api/Event/Update` |
| **RF-15** | Elimina Evento | UC-15 | `ManageEventCard` component | `DELETE /api/Event/{id}` |
| **RF-16** | Upload Immagini | UC-17 | `ImageUploader` component | `POST /api/Image/GetPresignedUrl` |
| **RF-17** | Elimina Account | UC-09, UC-18 | `DeleteAccountPage` component | `DELETE /api/Account/Delete` |

---

## 8. Requisiti Non Funzionali Dettagliati

### 8.1 Performance

| Metrica | Target | Misurazione |
|---------|--------|-------------|
| **TTFB** (Time To First Byte) | < 200ms | Vercel Analytics |
| **FCP** (First Contentful Paint) | < 1.8s | Lighthouse |
| **LCP** (Largest Contentful Paint) | < 2.5s | Lighthouse |
| **TTI** (Time To Interactive) | < 3.8s | Lighthouse |
| **CLS** (Cumulative Layout Shift) | < 0.1 | Lighthouse |
| **Lighthouse Score** | ≥ 90 | CI/CD pipeline |

**Strategie di Ottimizzazione**:
- Server Components per ridurre JavaScript client-side
- Lazy loading immagini con `react-intersection-observer`
- CDN edge caching (Vercel Edge Network)
- Image optimization con compressione automatica

---

### 8.2 Scalabilità

| Aspetto | Requisito | Implementazione |
|---------|-----------|-----------------|
| **Concurrent Users** | 10,000+ simultanei | AWS Lambda auto-scaling |
| **Database Connections** | Pool management | Connection pooling su Lambda |
| **Asset Delivery** | 1M+ immagini/giorno | Cloudflare R2 + CDN |
| **API Rate Limiting** | 100 req/min per user | Backend throttling |

---

### 8.3 Sicurezza

| Requisito | Standard | Implementazione |
|-----------|----------|-----------------|
| **HTTPS Only** | TLS 1.3 | Vercel + CloudFlare SSL |
| **Token Security** | JWT con scadenza | httpOnly cookies, 7 giorni validità |
| **Password Storage** | Bcrypt/Argon2 | Backend hashing (Lambda) |
| **XSS Protection** | OWASP | `isomorphic-dompurify` sanitization |
| **CSRF Protection** | Double Submit Cookie | Next.js native protection |
| **GDPR Compliance** | EU Regulation | Privacy policy, data deletion |

---

### 8.4 Accessibilità (a11y)

| Criterio | Livello WCAG | Status |
|----------|--------------|--------|
| **Contrast Ratio** | AA (4.5:1) | ✅ Implementato |
| **Keyboard Navigation** | AA | ✅ Implementato |
| **Screen Reader** | AA | 🚧 In progress |
| **Focus Indicators** | AA | ✅ Implementato |
| **Alt Text for Images** | A | ✅ Implementato |

---

### 8.5 Internazionalizzazione (i18n)

| Lingua | Copertura | Formato Date | Valuta |
|--------|-----------|--------------|--------|
| **Italiano** | 100% | dd/MM/yyyy | EUR € |
| **Inglese** | 100% | MM/dd/yyyy | EUR € |
| **Francese** | Pianificato Q3 2026 | - | - |
| **Spagnolo** | Pianificato Q3 2026 | - | - |

**Routing**: `/{locale}/path` (es. `/it/club/123`, `/en/club/123`)  
**Libreria**: `next-intl` 4.5+  
**Fallback**: Default locale = `it`

---

### 8.6 Browser Compatibility

| Browser | Versione Minima | % Utenti Target |
|---------|-----------------|-----------------|
| Chrome | 90+ | 60% |
| Safari | 14+ | 20% |
| Firefox | 88+ | 10% |
| Edge | 90+ | 8% |
| Mobile Safari (iOS) | 14+ | 15% |
| Chrome Mobile (Android) | 90+ | 25% |

**Testing Strategy**: Automated tests su BrowserStack o simili.

---

## 9. Vincoli e Assunzioni

### Vincoli Tecnologici
- Frontend vincolato a Next.js 15+ (App Router required)
- Backend deve essere serverless (AWS Lambda constraint)
- Storage immagini su S3-compatible (Cloudflare R2)

### Vincoli di Business
- Nessun pagamento integrato in MVP (fase successiva)
- Focus iniziale su mercato italiano
- Moderazione contenuti manuale (nessuna AI in V1)

### Assunzioni
- Gli utenti hanno connessione internet stabile (3G+)
- Browser moderni con JavaScript abilitato
- Club owners hanno immagini di qualità da caricare
- Backend Lambda API è sempre disponibile (99.9% SLA AWS)

---

*Per dettagli implementativi, consultare [ARCHITECTURE.md](./ARCHITECTURE.md) e [API_SPECIFICATION.md](./API_SPECIFICATION.md).*
