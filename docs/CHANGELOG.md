# Changelog - Club Now

Tutte le modifiche rilevanti al progetto Club Now verranno documentate in questo file.

Il formato è basato su [Keep a Changelog](https://keepachangelog.com/it/1.0.0/),
e questo progetto aderisce a [Semantic Versioning](https://semver.org/lang/it/).

## [3.3.2] - 2026-01-27

### Aggiunto
- Documentazione completa del progetto (PROJECT_OVERVIEW, GLOSSARY, CHANGELOG)
- Diagrammi architetturali e di flusso

### Migliorato
- Organizzazione documentazione tecnica
- Cross-references tra documenti

## [3.3.0] - 2026-01 (Stimato)

### Aggiunto
- Sistema di gestione eventi per Club Owner
- Upload immagini con compressione automatica (browser-image-compression)
- Supporto HEIC image conversion
- Pagina prezzi dedicata per club
- Sistema di favoriti
- Pagina FAQ e Contact Us

### Modificato
- Aggiornamento Next.js a versione 15.5.9
- Aggiornamento React a versione 19.0.0
- Miglioramenti performance con Turbopack

### Sicurezza
- Implementazione sanitizzazione HTML con isomorphic-dompurify
- Protezione CSRF nativa Next.js

## [3.2.0] - 2025-12 (Stimato)

### Aggiunto
- Internazionalizzazione completa (IT/EN) con next-intl 4.5
- Middleware per routing multilingua
- Sistema di autenticazione separato User/Owner
- Validazione sessione via Backend Lambda
- Route protection basata su ruoli

### Migliorato
- SEO con sitemap dinamico e manifest PWA
- Lazy loading immagini con react-intersection-observer

## [3.1.0] - 2025-11 (Stimato)

### Aggiunto
- Dashboard Club Owner
- Gestione recensioni e rating
- Ricerca avanzata con filtri (città, genere musicale, servizi)
- Pagine dettaglio club ed eventi
- Sistema di card responsive

### Modificato
- Refactoring componenti UI per riutilizzabilità
- Ottimizzazione caricamento asset da kitchen.club-now.com

## [3.0.0] - 2025-10 (MVP Launch - Stimato)

### Aggiunto
- Architettura Next.js 15 App Router
- TypeScript strict mode
- Tailwind CSS styling system
- Integrazione backend AWS Lambda (REST API)
- Storage Cloudflare R2 per immagini
- Deployment automatico su Vercel
- Sistema di autenticazione con token JWT
- Pagina home con ricerca
- Listing club ed eventi
- Layout responsive mobile-first

### Infrastruttura
- CI/CD pipeline con Vercel
- Separazione ambienti Production/Testing
- Edge delivery con Vercel Edge Network

---

## Convenzioni per Future Release

### Categorie di Modifiche
- **Aggiunto**: Nuove funzionalità
- **Modificato**: Cambiamenti a funzionalità esistenti
- **Deprecato**: Funzionalità che verranno rimosse
- **Rimosso**: Funzionalità rimosse
- **Corretto**: Bug fix
- **Sicurezza**: Patch di sicurezza

### Versioning
- **Major** (X.0.0): Breaking changes, nuova architettura
- **Minor** (3.X.0): Nuove funzionalità backward-compatible
- **Patch** (3.3.X): Bug fix e miglioramenti minori

---

## Roadmap Futura (Pianificato)

### [3.4.0] - Q2 2026
- [ ] Filtri avanzati estesi (dress code, price range)
- [ ] Notifiche real-time
- [ ] Condivisione social eventi
- [ ] Analytics dashboard per owners

### [3.5.0] - Q2 2026
- [ ] Mobile app React Native
- [ ] Push notifications
- [ ] Geolocalizzazione utente

### [4.0.0] - Q3 2026
- [ ] Sistema di pagamento integrato (ticket sales)
- [ ] API per partner
- [ ] AI recommendations
- [ ] Virtual tour 360°

---

*Per dettagli completi su ogni release, consultare i commit Git e le Pull Request.*
