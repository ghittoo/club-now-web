# Club Now - Documentation

> **Documentazione tecnica completa v3.3.2** | Ultimo aggiornamento: 27 Gennaio 2026

Benvenuti nella documentazione completa di **Club Now**, la piattaforma web che connette utenti della vita notturna con club ed eventi. Questa directory contiene informazioni esaustive su requisiti, architettura, API, deployment e best practices di sviluppo.

---

## 🚀 Quick Start

**Nuovo al progetto?** Inizia qui:

1. **[Project Overview](./PROJECT_OVERVIEW.md)** - Vision, mission, e panoramica del prodotto
2. **[Setup Guide](./SETUP.md)** - Installazione ambiente di sviluppo
3. **[Coding Standards](./CODING_STANDARDS.md)** - Convenzioni e best practices

---

## 📚 Documentazione per Ruolo

### 👨‍💼 Product Managers & Stakeholders
- [**Project Overview**](./PROJECT_OVERVIEW.md) - Executive summary, KPI, roadmap
- [**Requirements Analysis**](./REQUIREMENTS_ANALYSIS.md) - Use cases, user stories, requisiti funzionali
- [**Changelog**](./CHANGELOG.md) - Storia delle versioni e feature rilasciate

### 🎨 Designers
- [**UX Design**](./UX_DESIGN.md) - User flows, wireframes, design system
- [**Requirements Analysis**](./REQUIREMENTS_ANALYSIS.md) - User stories e acceptance criteria

### 👨‍💻 Frontend Developers
- [**Setup Guide**](./SETUP.md) - Configurazione ambiente locale
- [**Coding Standards**](./CODING_STANDARDS.md) - TypeScript, React, CSS conventions
- [**Project Structure**](./PROJECT_STRUCTURE.md) - Organizzazione codebase
- [**UX Design**](./UX_DESIGN.md) - Design system e component library
- [**API Specification**](./API_SPECIFICATION.md) - Endpoint REST del backend
- [**Glossary**](./GLOSSARY.md) - Terminologia tecnica e di dominio

### 🔧 Backend Developers
- [**API Specification**](./API_SPECIFICATION.md) - REST endpoints completi
- [**Database Design**](./DATABASE_DESIGN.md) - Schema, ERD, data dictionary
- [**Architecture**](./ARCHITECTURE.md) - Architettura serverless AWS Lambda

### 🏗️ DevOps & Infrastructure
- [**Architecture**](./ARCHITECTURE.md) - Stack tecnologico, deployment, scalabilità
- [**Deployment Guide**](./DEPLOYMENT.md) - CI/CD, rollback, monitoring
- [**Database Design**](./DATABASE_DESIGN.md) - Backup, partitioning, performance

### 🧪 QA & Testers
- [**Requirements Analysis**](./REQUIREMENTS_ANALYSIS.md) - Requisiti e acceptance criteria
- [**UX Design**](./UX_DESIGN.md) - User flows da testare
- [**API Specification**](./API_SPECIFICATION.md) - Contract testing

---

## 📖 Documentazione per Topic

### 📋 Planning & Requirements
| Documento | Descrizione |
|-----------|-------------|
| [**Project Overview**](./PROJECT_OVERVIEW.md) | Vision, mission, success metrics, roadmap |
| [**Requirements Analysis**](./REQUIREMENTS_ANALYSIS.md) | Use cases, user stories, traceability matrix, requisiti non-funzionali |
| [**Glossary**](./GLOSSARY.md) | Terminologia business e tecnica |
| [**Changelog**](./CHANGELOG.md) | Storia versioni e feature |

### 🎨 Design & UX
| Documento | Descrizione |
|-----------|-------------|
| [**UX Design**](./UX_DESIGN.md) | User flows, wireframes, design system, accessibility |

### 🏛️ Architecture & Design
| Documento | Descrizione |
|-----------|-------------|
| [**Architecture**](./ARCHITECTURE.md) | Stack tecnologico, component diagrams, sequence diagrams, security |
| [**Database Design**](./DATABASE_DESIGN.md) | ERD, schema tables, indexes, JSONB structures |
| [**Project Structure**](./PROJECT_STRUCTURE.md) | Organizzazione file e directory |

### 🔌 API & Integration
| Documento | Descrizione |
|-----------|-------------|
| [**API Specification**](./API_SPECIFICATION.md) | REST endpoints, request/response schemas, authentication, error codes |
| [**Software Specification**](./SOFTWARE_SPEC.md) | Data models TypeScript, middleware, i18n |

### 💻 Development
| Documento | Descrizione |
|-----------|-------------|
| [**Setup Guide**](./SETUP.md) | Installazione, configurazione, avvio locale |
| [**Coding Standards**](./CODING_STANDARDS.md) | TypeScript, React, CSS, Git conventions |

### 🚀 Operations & Deployment
| Documento | Descrizione |
|-----------|-------------|
| [**Deployment Guide**](./DEPLOYMENT.md) | CI/CD Vercel, environment vars, rollback, monitoring |

---

## 🔍 Quick Reference

### Tecnologie Chiave
- **Frontend**: Next.js 15, React 19, TypeScript 5.8
- **Styling**: Tailwind CSS + CSS Modules
- **Backend**: AWS Lambda (Serverless REST API)
- **Storage**: Cloudflare R2 (S3-compatible)
- **Hosting**: Vercel (Edge Network)
- **i18n**: next-intl

### Environment URLs
- **Production**: [https://club-now.com](https://club-now.com)
- **Assets CDN**: kitchen.club-now.com
- **Backend API**: `hlhlj37xgbef6e5stpktztrrai0cuglz.lambda-url.eu-central-1.on.aws`

### Key Commands
```bash
npm run dev      # Development server (localhost:3000)
npm run build    # Production build
npm run lint     # Code linting
npm start        # Start production server locally
```

---

## 🗺️ Documentation Map

```mermaid
graph TD
    Start[📍 Start Here] --> Role{Il tuo ruolo?}
    
    Role -->|Product| PO[PROJECT_OVERVIEW]
    Role -->|Designer| UX[UX_DESIGN]
    Role -->|Developer| Setup[SETUP]
    Role -->|DevOps| Deploy[DEPLOYMENT]
    
    PO --> Req[REQUIREMENTS_ANALYSIS]
    UX --> Req
    
    Setup --> Code[CODING_STANDARDS]
    Code --> Arch[ARCHITECTURE]
    
    Arch --> API[API_SPECIFICATION]
    Arch --> DB[DATABASE_DESIGN]
    
    Deploy --> Arch
    
    style Start fill:#9f9
    style Role fill:#ff9
    style PO fill:#9cf
    style UX fill:#f9c
    style Setup fill:#9cf
    style Deploy fill:#fc9
```

---

## 📞 Supporto & Risorse

- **Issues**: Usa GitHub Issues per bug e feature requests
- **Discussions**: GitHub Discussions per domande generali
- **Internal Wiki**: [Link se disponibile]

---

## 📄 Licenza

Questo progetto è proprietario. Tutti i diritti riservati © 2026 Club Now.

---

*Generated with ❤️ by Club Now Development Team*
