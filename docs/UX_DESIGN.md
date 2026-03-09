# UX Design - Club Now

Documentazione dell'esperienza utente e del design system della piattaforma Club Now.

## 1. Design Philosophy

### Principi Guida
- **Minimal Friction**: Ridurre al minimo i click necessari per raggiungere l'obiettivo
- **Dark First**: Design ottimizzato per ambienti con bassa luminosità (target: vita notturna)
- **Mobile Priority**: La maggior parte degli utenti accede da smartphone
- **Visual Hierarchy**: Guidare l'attenzione con contrasti e dimensioni

### Target Users
- **Primary**: Giovani 18-35 anni, utenti mobile, alta familiarità con app moderne
- **Secondary**: Club owners 25-50 anni, uso prevalente desktop per gestione

---

## 2. User Flows

### 2.1 Flow: Registrazione e Login Utente

```mermaid
flowchart TD
    Start([User apre app]) --> Landing[Home Page]
    Landing --> SearchWO{Vuole cercare<br/>senza account?}
    
    SearchWO -->|Sì| Browse[Sfoglia eventi]
    SearchWO -->|No| NeedAccount[Clicca Login/Registrazione]
    
    NeedAccount --> ChooseRole{Tipo utente?}
    ChooseRole -->|User| RegUser[/account/user/register]
    ChooseRole -->|Owner| RegOwner[/account/owner/register]
    
    RegUser --> FillForm[Compila form<br/>email, password]
    FillForm --> Submit[Invia registrazione]
    Submit --> EmailSent[Email verifica inviata]
    EmailSent --> CodePage[/security-code]
    CodePage --> EnterCode[Inserisce codice]
    EnterCode --> Verify{Codice<br/>corretto?}
    
    Verify -->|No| CodePage
    Verify -->|Sì| Complete[Registrazione completata]
    Complete --> Dashboard[Redirect Dashboard User]
    
    RegOwner --> FillFormOwner[Form + dati club]
    FillFormOwner --> Submit
    
    Browse --> LikeEvent{Vuole salvare<br/>preferito?}
    LikeEvent -->|Sì| MustLogin[Prompt: Login richiesto]
    MustLogin --> NeedAccount
    LikeEvent -->|No| Continue[Continua navigazione]
```

**Punti Critici UX**:
- Permettere browsing **senza login** per ridurre attriti iniziali
- Prompt login **solo quando necessario** (es. salvare preferito, scrivere recensione)
- Processo verifica email **in 5 step** (costante `finalRegistrationStep`)
- Possibilità di **re-invio codice** dopo 60 secondi

---

### 2.2 Flow: Ricerca e Scoperta Eventi

```mermaid
flowchart TD
    Home[Home Page] --> SelectCity[Seleziona città]
    SelectCity --> SearchPage["/search/[city]"]
    
    SearchPage --> LoadCards[Carica prime 12 card eventi]
    LoadCards --> Display[Visualizza risultati]
    
    Display --> UserAction{Azione utente?}
    
    UserAction -->|Scroll down| InfiniteScroll{Raggiunto<br/>fine pagina?}
    InfiniteScroll -->|Sì| FetchMore[Fetch 10 card aggiuntive]
    FetchMore --> Display
    InfiniteScroll -->|No| Display
    
    UserAction -->|Applica filtro| UpdateFilters[Aggiorna SearchQueryData]
    UpdateFilters --> ReloadResults[Ricarica risultati filtrati]
    ReloadResults --> Display
    
    UserAction -->|Click su card| Details["/events/[id]"]
    Details --> ShowDetail[Mostra dettaglio completo]
    
    ShowDetail --> DetailAction{Azione?}
    DetailAction -->|Salva preferito| AddFav[POST /api/Favorite/Add]
    DetailAction -->|Vedi prezzi| PricePage["/prices/[clubId]"]
    DetailAction -->|Vedi club| ClubPage["/club/[id]"]
    DetailAction -->|Back| Display
```

**KPI UX**:
- **Time to First Result**: < 2 secondi dal click su città
- **Infinite Scroll**: Seamless, nessun flash o reload percepibile
- **Filter Response Time**: < 500ms per aggiornamento risultati

---

### 2.3 Flow: Creazione Evento (Owner)

```mermaid
flowchart TD
    Dashboard[Owner Dashboard] --> CreateBtn[Click "Crea Evento"]
    CreateBtn --> Form[Manage Event Form]
    
    Form --> FillBasic[Compila campi base<br/>titolo, data, orari]
    FillBasic --> AddImages{Aggiungere<br/>immagini?}
    
    AddImages -->|Sì| SelectFiles[Seleziona file<br/>max 10 immagini]
    SelectFiles --> Compress[Auto-compress<br/>browser-image-compression]
    Compress --> GetPresigned[POST /api/Image/GetPresignedUrl]
    GetPresigned --> Upload[Upload a Cloudflare R2]
    Upload --> Preview[Mostra preview]
    
    AddImages -->|No| Preview
    Preview --> AddPrices{Aggiungere<br/>prezzi?}
    
    AddPrices -->|Sì| PriceForm[Form prezzi<br/>valore, descrizione]
    PriceForm --> FinalReview
    AddPrices -->|No| FinalReview[Review finale]
    
    FinalReview --> Publish{Pubblicare?}
    Publish -->|Sì| Submit[POST /api/Event/Create]
    Submit --> Success[Successo: Evento pubblicato]
    Success --> Dashboard
    
    Publish -->|Salva bozza| SaveDraft[Salva localmente]
    SaveDraft --> Dashboard
```

**Ottimizzazioni UX**:
- **Compressione automatica** immagini lato client (riduce tempo upload)
- **Preview in tempo reale** di come apparirà la card evento
- **Autosave bozza** ogni 30 secondi (prevenire perdita dati)
- **Upload parallelo** di immagini multiple

---

## 3. Wireframes e Layout Patterns

### 3.1 Home Page (Desktop)

```
┌─────────────────────────────────────────────────┐
│  🏠 CLUB NOW        🌍 IT  |  🔑 Login          │ ← Header
├─────────────────────────────────────────────────┤
│                                                 │
│         Trova la tua serata perfetta           │ ← Hero
│         [🔍 Cerca città...        ⌄]           │
│                                                 │
├─────────────────────────────────────────────────┤
│  🔥 Eventi in evidenza                          │
│  ┌────────┐  ┌────────┐  ┌────────┐           │
│  │ Event  │  │ Event  │  │ Event  │  →        │ ← Carousel
│  │  Card  │  │  Card  │  │  Card  │           │
│  └────────┘  └────────┘  └────────┘           │
├─────────────────────────────────────────────────┤
│  🏢 Club popolari                               │
│  ┌────────┐  ┌────────┐  ┌────────┐           │
│  │  Club  │  │  Club  │  │  Club  │  →        │
│  │  Card  │  │  Card  │  │  Card  │           │
│  └────────┘  └────────┘  └────────┘           │
└─────────────────────────────────────────────────┘
│  About | FAQ | Support | Privacy               │ ← Footer
└─────────────────────────────────────────────────┘
```

### 3.2 Search Results (Mobile)

```
┌───────────────────┐
│ ← Search: Milano  │ ← Sticky header
│ [Filtri ≡]        │
├───────────────────┤
│ 🎵 Genere: Tutti  │
│ 📅 Data: Tutti    │ ← Filter chips
├───────────────────┤
│ ┌───────────────┐ │
│ │   [Img]       │ │
│ │ Club Paradise │ │ ← Event Card
│ │ ⭐ 4.5  💙 234 │ │
│ └───────────────┘ │
│ ┌───────────────┐ │
│ │   [Img]       │ │
│ │ Neon Nights   │ │
│ │ ⭐ 4.8  💙 567 │ │
│ └───────────────┘ │
│       ⋮           │ ← Infinite scroll
└───────────────────┘
```

### 3.3 Event Detail Page

```
┌─────────────────────────────────────────┐
│  ← Back                          ❤️ 234  │ ← Navigation
├─────────────────────────────────────────┤
│                                         │
│         [Hero Image Evento]             │ ← Full-width image
│                                         │
├─────────────────────────────────────────┤
│  🎉 Neon Summer Party                   │
│  📍 Club Paradise - Milano              │ ← Basic info
│  📅 Sabato 15 Febbraio, 23:00          │
│  ⭐ 4.8 (142 recensioni)                │
├─────────────────────────────────────────┤
│  💿 Line-up DJ:                         │
│  • DJ Marco Rossi                       │ ← Details
│  • DJ Sara Bianchi                      │
│  🎵 Genere: House, Techno               │
├─────────────────────────────────────────┤
│  💰 Prezzi                              │
│  [ Vedi listino prezzi → ]             │ ← CTA
├─────────────────────────────────────────┤
│  📝 Recensioni (142)                    │
│  ┌─────────────────────────┐           │
│  │ ⭐⭐⭐⭐⭐ "Fantastico!"  │           │ ← Reviews
│  │ - Mario, 2 giorni fa    │           │
│  └─────────────────────────┘           │
│       [ Carica altre... ]               │
└─────────────────────────────────────────┘
```

---

## 4. Design System

### 4.1 Color Palette

**Da `globals.css`**:

| Token | Valore | Utilizzo |
|-------|--------|----------|
| `--background-primary` | `#000000` (Black) | Sfondo principale app |
| `--background-secondary` | `#171717` | Card, componenti elevati |
| `--primary-text` | `#FFFFFF` (White) | Testo principale |
| `--secondary-text` | `#AAAAAA` | Testo secondario, labels |
| `--red` | `#FF3B30` | Errori, azioni distruttive, like |
| `--blue` | `rgb(0, 145, 255)` | Link, CTA primarie |
| `--warning` | `rgb(255, 159, 10)` | Warning, notifiche |

**Contrast Ratios** (WCAG AA Compliance):
- Primary text su primary bg: **21:1** ✅
- Secondary text su primary bg: **7.5:1** ✅
- Blue su black: **6.8:1** ✅

---

### 4.2 Typography

**Font Stack**: `Arial, Helvetica, sans-serif`

| Elemento | Font Size | Weight | Line Height |
|----------|-----------|--------|-------------|
| **H1 (Hero)** | 48px / 3rem | Bold | 1.2 |
| **H2 (Section)** | 32px / 2rem | Bold | 1.3 |
| **H3 (Card Title)** | 20px / 1.25rem | Semibold | 1.4 |
| **Body Text** | 16px / 1rem | Regular | 1.6 |
| **Small Text** | 14px / 0.875rem | Regular | 1.5 |
| **Caption** | 12px / 0.75rem | Regular | 1.4 |

**Best Practices**:
- `-webkit-font-smoothing: antialiased` per rendering liscio
- `-moz-osx-font-smoothing: grayscale` per macOS

---

### 4.3 Spacing Scale

Basato su sistema a 4px grid:

```
4px   → Extra small (xs)
8px   → Small (sm)
12px  → Medium (md)
16px  → Large (lg)
24px  → Extra large (xl)
32px  → 2x large (2xl)
48px  → 3x large (3xl)
```

---

### 4.4 Border Radius

| Token | Valore | Utilizzo |
|-------|--------|----------|
| `--button-radius` | `16px` | Bottoni standard, input |
| `--button-radius2` | `25px` | Bottoni pill, tag |

**Componenti**:
- **Card**: `12px` arrotondamenti smussati
- **Modal/Popup**: `20px` per enfasi
- **Images**: `8px` per mantenere consistenza

---

### 4.5 Component Library

#### ClubCard / EventCard
**Struttura**:
```tsx
<Card>
  <ImageBlurBgElement src={image} />  // Background sfocato
  <Image />                            // Immagine principale
  <Title />
  <Metadata>
    <Rating />
    <Favorites />
  </Metadata>
</Card>
```

**States**:
- Default
- Hover (scale 1.02, shadow)
- Loading (skeleton)

---

#### Header
**Comportamento**:
- **Desktop**: Logo | Navigation | Language Selector | Login
- **Mobile**: Logo | Hamburger menu
- **Sticky**: Sì, con shadow al scroll

---

#### Footer
**Sezioni**:
- Links legali (Privacy, Terms, Cookie Policy)
- Social media
- Language selector
- Copyright

---

### 4.6 Iconografia

**Sistema**:
- Emoji native per rapidità e riconoscibilità universale
- SVG custom per icone funzionali (arrow, close, menu)

**Esempi**:
- 🏠 Home
- 🔍 Search
- ❤️ Favorite
- ⭐ Rating
- 📅 Date
- 🎵 Music Genre
- 💰 Price

---

## 5. Responsive Breakpoints

| Breakpoint | Width | Target |
|------------|-------|--------|
| **Mobile** | < 640px | Smartphone |
| **Tablet** | 640px - 1024px | Tablet, small laptop |
| **Desktop** | 1024px - 1440px | Desktop standard |
| **Wide** | > 1440px | Large monitors |

**Max Width Constraints**:
- `--max-width: 1300px` (contenuto principale)
- `--max-width-text-pages: 900px` (pagine testuali)

---

## 6. Animations & Transitions

### Micro-interactions

**Hover Effects**:
```css
transition: transform 0.2s ease, box-shadow 0.2s ease;
```
- **Cards**: Scale 1.02, shadow elevation
- **Buttons**: Subtle color shift, scale 0.98 on active

**Loading States**:
- `SpinningLoader` component con animation rotate
- Skeleton screens per card loading

**Page Transitions**:
- Next.js native transitions (route changes)
- Fade in/out per modali: `opacity 0.3s ease`

---

## 7. Accessibility (a11y) Guidelines

### Keyboard Navigation
- **Tab Order**: Logico e sequenziale
- **Focus Indicators**: Visible outline (`2px solid var(--blue)`)
- **Skip Links**: "Skip to main content" per screen reader

### Screen Reader Support
- **Alt Text**: Tutte le immagini significative
- **ARIA Labels**: Su icone non testuali
- **Semantic HTML**: `<nav>`, `<main>`, `<article>`, `<section>`

### Color Contrast
- Tutti i testi rispettano WCAG AA (4.5:1)
- Elementi interattivi con focus visibile high-contrast

---

## 8. Performance Optimization UX

### Image Loading Strategy
- **Lazy Loading**: `react-intersection-observer` per immagini fuori viewport
- **Compression**: Client-side con `browser-image-compression`
- **Progressive JPEG**: Caricamento graduale

### Perceived Performance
- **Skeleton Screens**: Invece di spinner generici
- **Optimistic UI**: Show results prima della conferma backend (es. like)
- **Infinite Scroll**: Prefetch prossime card quando user è a 80% scroll

---

## 9. Error States & Empty States

### Error Messages
**Tone**: Amichevole, non tecnico, actionable

Esempi:
- ❌ ~~"Error 404: Resource not found"~~
- ✅ "Ops! Questa pagina non esiste. [Torna alla home →]"

### Empty States
- **No search results**: `<NoSearchResults />` con suggerimenti alternativi
- **No favorites yet**: "Inizia ad esplorare eventi e salvali qui!"
- **No events in city**: "Nessun evento programmato. Controlla altre città!"

---

## 10. Localization (i18n) UX

### Language Switcher
- **Position**: Header (desktop) e Footer (mobile)
- **Format**: Flag icon + codice lingua (🇮🇹 IT | 🇬🇧 EN)
- **Persistence**: Salvato in cookie `NEXT_LOCALE`

### Content Adaptation
- **Date Format**: 
  - IT: `dd/MM/yyyy` (es. 15/02/2026)
  - EN: `MM/dd/yyyy` (es. 02/15/2026)
- **Currency**: EUR € per entrambi (mercato europeo)
- **Text Length**: Design flessibile per variazioni linguistiche

---

*Per implementazione tecnica, vedere [FRONTEND_SPEC.md](./FRONTEND_SPEC.md) e [CODING_STANDARDS.md](./CODING_STANDARDS.md).*
