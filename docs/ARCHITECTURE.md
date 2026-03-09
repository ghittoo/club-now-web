# Architettura del Sistema (System Architecture)

## Panoramica
**Club Now** adotta un'architettura moderna, disaccoppiata e serverless, progettata per garantire alte prestazioni, scalabilità automatica e facilità di manutenzione.

---

## Stack Tecnologico

### Frontend Layer
- **Framework**: [Next.js 15](https://nextjs.org/) (App Router, React Server Components)
- **Runtime**: React 19.0.0
- **Linguaggio**: TypeScript 5.8.3 (strict mode)
- **Styling**: Tailwind CSS + CSS Modules
- **Internationalization**: next-intl 4.5.3
- **Image Handling**: browser-image-compression 2.0.2, heic-convert 2.1.0
- **Security**: isomorphic-dompurify 2.22.0 (XSS protection)

### Backend Layer
- **Compute**: AWS Lambda (Serverless Functions)
- **API Style**: REST via Lambda Function URLs
- **Regions**: eu-central-1 (Frankfurt)
- **Environments**: 
  - Production: `hlhlj37xgbef6e5stpktztrrai0cuglz.lambda-url.eu-central-1.on.aws`
  - Testing: `kbmkuieiegzpqtfmzwlfr4mlj40xgqco.lambda-url.eu-central-1.on.aws`

### Storage & Assets
- **Object Storage**: Cloudflare R2 (S3-compatible)
- **Asset Domain**: kitchen.club-now.com
- **CDN**: Cloudflare + Vercel Edge Network

### Hosting & Deployment
- **Platform**: Vercel (Serverless deployment)
- **Edge Locations**: Global distribution
- **CI/CD**: GitHub integration (auto-deploy on push to `main`)

---

## Architettura di Alto Livello

```mermaid
graph TB
    subgraph "Client Layer"
        Browser[Web Browser]
        Mobile[Mobile Browser]
    end
    
    subgraph "Vercel Edge Network"
        EdgeCache[Edge Cache]
        Middleware[Next.js Middleware<br/>Auth + i18n]
    end
    
    subgraph "Frontend (Vercel)"
        NextApp[Next.js 15 App]
        ServerComponents[Server Components]
        ClientComponents[Client Components]
    end
    
    subgraph "Backend (AWS)"
        Lambda[Lambda Functions<br/>REST API]
        DB[(Database)]
    end
    
    subgraph "Storage (Cloudflare)"
        R2[R2 Object Storage<br/>Images & Assets]
    end
    
    Browser --> EdgeCache
    Mobile --> EdgeCache
    EdgeCache --> Middleware
    Middleware --> NextApp
    
    NextApp --> ServerComponents
    NextApp --> ClientComponents
    
    ServerComponents --> Lambda
    ClientComponents --> Lambda
    ClientComponents --> R2
    
    Lambda --> DB
    
    style EdgeCache fill:#f9f,stroke:#333
    style Middleware fill:#ff9,stroke:#333
    style Lambda fill:#9cf,stroke:#333
    style R2 fill:#9f9,stroke:#333
```

---

## Diagrammi di Componenti Dettagliati

### Frontend Component Architecture

```mermaid
graph TD
    subgraph "App Router Structure"
        Root[app/layout.tsx]
        LocaleRoot["app/[locale]/layout.tsx"]
        
        HomeGroup["(home-search)"]
        AccountGroup["(account-pages)"]
        ClubGroup["(club-page)"]
        EventGroup["(events-page)"]
    end
    
    subgraph "Shared Components"
        Header[Header]
        Footer[Footer]
        ClubCard[ClubCard]
        EventCard[EventCard]
        Popup[Popup/Modal]
    end
    
    subgraph "Utils & Services"
        Global[global.ts<br/>Config & URLs]
        Auth[actions_authentication.ts]
        Validator[validator.ts]
        Formatter[PriceFormatter.ts]
    end
    
    Root --> LocaleRoot
    LocaleRoot --> HomeGroup
    LocaleRoot --> AccountGroup
    LocaleRoot --> ClubGroup
    LocaleRoot --> EventGroup
    
    HomeGroup --> Header
    HomeGroup --> ClubCard
    HomeGroup --> EventCard
    
    ClubCard --> Global
    EventCard --> Global
    
    Auth --> Global
```

---

## Sequence Diagrams (Flussi Critici)

### 1. Authentication Flow (JWT Token Based)

```mermaid
sequenceDiagram
    actor User
    participant Browser
    participant Middleware
    participant NextApp as Next.js App
    participant Lambda as AWS Lambda
    
    User->>Browser: Visita /account/user
    Browser->>Middleware: Request + Cookie(token)
    
    alt Token Present
        Middleware->>Lambda: GET /api/Account/ValidateSessionId<br/>Header: Authorization: {token}
        
        alt Token Valid
            Lambda-->>Middleware: 200 OK<br/>{ role: 0 }
            Middleware-->>NextApp: Continue (allow access)
            NextApp-->>Browser: Render /account/user
        else Token Invalid/Expired
            Lambda-->>Middleware: 401 Unauthorized
            Middleware->>Middleware: Delete token cookie
            Middleware-->>Browser: Redirect to /account/login
        end
    else No Token
        Middleware-->>Browser: Redirect to /account/login
    end
```

**Note Tecniche**:
- Token storage: **httpOnly cookie** (sicuro contro XSS)
- Token lifetime: ~7 giorni (configurabile backend)
- Middleware execution: **Edge runtime** (latenza < 50ms)

---

### 2. Image Upload Flow (With Compression)

```mermaid
sequenceDiagram
    actor Owner
    participant Browser
    participant Compressor as browser-image-compression
    participant NextApp as Next.js
    participant Lambda
    participant R2 as Cloudflare R2
    
    Owner->>Browser: Seleziona immagini (max 10)
    Browser->>Compressor: Compress images<br/>(target: 1MB, quality: 0.8)
    Compressor-->>Browser: Compressed Blobs
    
    Browser->>NextApp: Request presigned URLs
    NextApp->>Lambda: POST /api/Image/GetPresignedUrl<br/>{ count: 10, type: "event" }
    Lambda-->>NextApp: { urls: [...presignedUrls] }
    NextApp-->>Browser: Return presigned URLs
    
    loop For each image
        Browser->>R2: PUT {presignedUrl}<br/>Body: compressed image
        R2-->>Browser: 200 OK
    end
    
    Browser->>Browser: Show preview thumbnails
    Owner->>Browser: Confirm & Submit event
    Browser->>Lambda: POST /api/Event/Create<br/>{ ...data, imageUrls: [...] }
    Lambda-->>Browser: 201 Created
```

**Optimizations**:
- **Client-side compression**: Riduce bandwidth 70-80%
- **Parallel uploads**: Fino a 6 simultanei (browser limit)
- **Progress tracking**: Real-time upload bars per UX

---

### 3. Search & Infinite Scroll Flow

```mermaid
sequenceDiagram
    actor User
    participant Browser
    participant NextApp
    participant Lambda
    participant DB
    
    User->>Browser: Navigate to /search/Milano
    Browser->>NextApp: GET /search/Milano
    NextApp->>Lambda: GET /api/Search/Events?city=Milano&limit=12
    Lambda->>DB: Query eventi (LIMIT 12)
    DB-->>Lambda: Results[1-12] + hasMore: true
    Lambda-->>NextApp: { events: [...], hasMore: true }
    NextApp-->>Browser: Render 12 EventCards
    
    User->>Browser: Scroll to bottom (80% page)
    Browser->>Browser: IntersectionObserver triggered
    Browser->>Lambda: GET /api/Search/Events?city=Milano&offset=12&limit=10
    Lambda->>DB: Query eventi (OFFSET 12, LIMIT 10)
    DB-->>Lambda: Results[13-22] + hasMore: true
    Lambda-->>Browser: { events: [...], hasMore: true }
    Browser->>Browser: Append 10 new EventCards
```

**Performance Metrics**:
- **Initial load**: < 2s (12 cards)
- **Infinite scroll fetch**: < 800ms (10 cards)
- **Prefetch trigger**: 80% scroll position

---

## Data Flow Diagrams

### Request Lifecycle (Full Stack)

```mermaid
flowchart LR
    User[User] -->|1. HTTPS Request| Vercel[Vercel Edge]
    Vercel -->|2. Execute| MW[Middleware<br/>Auth + i18n]
    MW -->|3. Validated| SSR[Next.js SSR]
    
    SSR -->|4a. Server Component| SC[Fetch from Lambda]
    SSR -->|4b. Client Component| HTML[Send HTML + JS]
    
    SC -->|5. API Call| Lambda[AWS Lambda]
    Lambda -->|6. Query| DB[(Database)]
    DB -->|7. Data| Lambda
    Lambda -->|8. JSON| SC
    
    SC -->|9. RSC Payload| HTML
    HTML -->|10. Response| Vercel
    Vercel -->|11. Cache & Deliver| User
    
    User -->|12. Hydration| Hydrate[Client-side JS]
    Hydrate -->|13. Interactivity| Interactive[Interactive App]
    Interactive -->|14. User Actions| API[Direct API Calls]
    API -->|15. Fetch| Lambda
```

---

## Deployment Architecture

```mermaid
graph TB
    subgraph "Development"
        Dev[Developer]
        Local[Local Dev Server<br/>npm run dev]
    end
    
    subgraph "Version Control"
        Git[GitHub Repository]
        MainBranch[main branch]
    end
    
    subgraph "CI/CD (Vercel)"
        Webhook[GitHub Webhook]
        Build[Build Process<br/>next build]
        Tests[Linting<br/>next lint]
        Deploy[Deploy to Edge]
    end
    
    subgraph "Production"
        Edge[Vercel Edge Network]
        Prod[Production App<br/>club-now.com]
    end
    
    Dev -->|git push| Git
    Git -->|trigger| Webhook
    Webhook --> Build
    Build --> Tests
    Tests -->|success| Deploy
    Deploy --> Edge
    Edge --> Prod
    
    Local -.->|testing| Dev
```

**Deployment Times**:
- Build: ~2-3 minutes
- Deploy: ~30 seconds
- Propagation to all edges: ~1 minute
- **Total**: < 5 minutes from push to live

---

## Security Architecture

### Layer di Sicurezza

```mermaid
graph TD
    subgraph "Edge Security"
        HTTPS[HTTPS/TLS 1.3]
        DDoS[DDoS Protection<br/>Vercel/Cloudflare]
    end
    
    subgraph "Application Security"
        MW[Middleware<br/>Token Validation]
        CSRF[CSRF Protection<br/>Next.js Native]
        XSS[XSS Sanitization<br/>dompurify]
    end
    
    subgraph "API Security"
        Auth[JWT Authentication]
        RateLimit[Rate Limiting]
        Validation[Input Validation]
    end
    
    subgraph "Data Security"
        Encrypt[Encryption at Rest]
        HTTPS2[Encryption in Transit]
        GDPR[GDPR Compliance]
    end
    
    HTTPS --> MW
    DDoS --> MW
    MW --> CSRF
    MW --> XSS
    CSRF --> Auth
    XSS --> Auth
    Auth --> RateLimit
    RateLimit --> Validation
    Validation --> Encrypt
    Encrypt --> GDPR
```

### Threat Mitigation Matrix

| Threat | Mitigation | Implementation |
|--------|------------|----------------|
| **XSS** | Content sanitization | `isomorphic-dompurify` |
| **CSRF** | SameSite cookies | Next.js default config |
| **SQL Injection** | Parameterized queries | Backend ORM (assumed) |
| **DDoS** | Rate limiting + CDN | Vercel + Cloudflare |
| **Session Hijacking** | httpOnly + Secure cookies | Middleware implementation |
| **MITM** | HTTPS enforced | TLS 1.3 mandatory |
| **Data Breach** | Encryption + Access control | AWS security groups |

---

## Scalability & Performance

### Auto-Scaling Strategy

```mermaid
graph LR
    Load[User Load] --> Detection{Load > Threshold?}
    Detection -->|Yes| Scale[Auto Scale]
    Detection -->|No| Maintain[Maintain Current]
    
    Scale --> Lambda[Lambda: 0 → 1000+ instances]
    Scale --> Vercel[Vercel: Edge caching]
    Scale --> R2[R2: Bandwidth auto-scale]
    
    Lambda --> Monitor[CloudWatch Monitoring]
    Vercel --> Monitor
    R2 --> Monitor
    
    Monitor --> Detection
```

**Scaling Limits**:
- **Lambda**: 1000 concurrent executions (configurable)
- **Vercel**: Unlimited bandwidth (Enterprise plan)
- **R2**: 10M+ requests/day

### Caching Strategy

| Layer | Strategy | TTL | Invalidation |
|-------|----------|-----|--------------|
| **Vercel Edge** | CDN cache | 1 hour | On deploy |
| **Browser** | Static assets | 1 year | Version hash |
| **API Responses** | `no-cache` (dynamic) | - | - |
| **Images (R2)** | CDN cache | 1 week | Manual purge |

---

## Monitoring & Observability

### Key Metrics Tracked

```mermaid
graph TD
    subgraph "Frontend Metrics"
        FCP[First Contentful Paint]
        LCP[Largest Contentful Paint]
        TTI[Time to Interactive]
        CLS[Cumulative Layout Shift]
    end
    
    subgraph "Backend Metrics"
        Latency[API Latency]
        Errors[Error Rate]
        Throughput[Requests/sec]
    end
    
    subgraph "Business Metrics"
        Users[Active Users]
        Conversions[Conversions]
        Retention[Retention Rate]
    end
    
    FCP --> Dashboard[Vercel Analytics]
    LCP --> Dashboard
    TTI --> Dashboard
    CLS --> Dashboard
    
    Latency --> CloudWatch[AWS CloudWatch]
    Errors --> CloudWatch
    Throughput --> CloudWatch
    
    Users --> Analytics[Custom Analytics]
    Conversions --> Analytics
    Retention --> Analytics
```

**Alert Thresholds**:
- Error rate > 5%: Immediate alert
- Latency > 2s (p95): Warning
- Availability < 99.9%: Critical

---

## Disaster Recovery & Backup

### Backup Strategy
- **Database**: Daily snapshots + WAL archiving
- **Assets**: Cloudflare R2 versioning enabled
- **Code**: Git repository + Vercel deployment history

### Recovery Time Objectives
- **RTO** (Recovery Time Objective): < 1 hour
- **RPO** (Recovery Point Objective): < 24 hours (daily backups)

---

## Technology Trade-offs & Decisions

| Decision | Alternative | Justification |
|----------|-------------|---------------|
| **Next.js 15** | Remix, Astro | Best React framework for SSR + SSG hybrid |
| **AWS Lambda** | EC2, ECS | Serverless = zero ops, auto-scaling |
| **Vercel** | Netlify, AWS Amplify | Best Next.js integration, superior DX |
| **Cloudflare R2** | AWS S3 | Lower egress costs, faster EU delivery |
| **TypeScript** | JavaScript | Type safety prevents 70% of bugs |
| **Tailwind** | Styled-components | Faster development, smaller bundles |

---

*Per dettagli implementativi, consultare [SOFTWARE_SPEC.md](./SOFTWARE_SPEC.md), [API_SPECIFICATION.md](./API_SPECIFICATION.md) e [FRONTEND_SPEC.md](./FRONTEND_SPEC.md).*
