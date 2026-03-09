# Deployment Guide - Club Now

Guida completa al deployment dell'applicazione Club Now.

## Overview

Il deployment di Club Now è completamente automatizzato tramite **Vercel** con integrazione GitHub.

---

## Environments

| Environment | Branch | URL | Purpose |
|-------------|--------|-----|---------|
| **Production** | `main` | https://club-now.com | Live app users |
| **Preview** | `feature/*` | Auto-generated | PR review |
| **Local** | - | localhost:3000 | Development |

---

## CI/CD Pipeline

```mermaid
flowchart LR
    Dev[Developer] -->|git push| GitHub[GitHub Repository]
    GitHub -->|Webhook| Vercel[Vercel Platform]
    
    Vercel --> Install[npm install]
    Install --> Lint[npm run lint]
    Lint --> Build[npm run build]
    
   Build -->|Success| Deploy[Deploy to Edge]
    Build -->|Failure| Notify[Notify Developer]
    
    Deploy --> Cache[Invalidate Cache]
    Cache --> Live[Production Live]
    
    Notify --> Dev
```

**Timeline**:
1. Push to `main`: ~10 seconds
2. `npm install`: ~60 seconds
3. `next build`: ~120 seconds
4. Deploy + Propagation: ~60 seconds
**Total**: ~4-5 minutes

---

## Deployment Steps

### 1. Local Development

```bash
# Clone repository
git clone https://github.com/your-org/club-now-frontend.git
cd club-now-frontend

# Install dependencies
npm install

# Run dev server
npm run dev
```

Server runs on `http://localhost:3000`

---

### 2. Feature Development

```bash
# Create feature branch
git checkout -b feature/new-component

# Make changes...
git add .
git commit -m "feat: add new component"

# Push to GitHub
git push origin feature/new-component
```

**Vercel creates automatic preview deployment** → Check preview URL in PR

---

### 3. Production Deployment

```bash
# Merge PR to main
git checkout main
git merge feature/new-component
git push origin main
```

**Vercel automatically deploys to production** 🚀

---

## Environment Variables

### Vercel Configuration

Variables set in Vercel Dashboard → Project Settings → Environment Variables:

| Variable | Value | Environment |
|----------|-------|-------------|
| `NEXT_PUBLIC_APP_ENV` | `production` | Production |
| `NEXT_PUBLIC_APP_ENV` | `preview` | Preview |

> **Note**: Le URL del backend sono hardcoded in `src/utils/global.ts` quindi non servono env vars per API endpoints.

---

## Build Configuration

### next.config.mjs

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,  // External images (kitchen.club-now.com)
    domains: ['kitchen.club-now.com']
  },
  // i18n gestito da next-intl

---

## Rollback Procedures

### Via Vercel Dashboard

1. Vai a **Vercel Dashboard** → Deployments
2. Trova deployment stabile precedente
3. Click **⋯** → **Promote to Production**
4. Conferma rollback

**Time**: < 60 secondi

### Via Git Revert

```bash
# Identifica commit da revertire
git log --oneline

# Revert commit
git revert <commit-hash>
git push origin main
```

Vercel auto-deploya la versione revertita.

---

## Health Checks

### Post-Deploy Verification

```bash
# Check homepage
curl https://club-now.com

# Check API connectivity
curl -I https://hlhlj37xgbef6e5stpktztrrai0cuglz.lambda-url.eu-central-1.on.aws
```

**Automated Checks** (Vercel):
- Build success/failure
- Lighthouse scores (Performance, Accessibility, SEO)
- Broken links detection

---

## Monitoring & Alerts

### Vercel Analytics

- **Speed Insights**: Real User Monitoring (RUM)
- **Web Vitals**: LCP, FID, CLS tracking
- **Geo Distribution**: User locations

### Error Tracking

**Setup Sentry** (recommended):

```bash
npm install @sentry/nextjs
npx @sentry/wizard@latest -i nextjs
```

Config in `sentry.client.config.ts`:
```typescript
Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  environment: process.env.NEXT_PUBLIC_APP_ENV
});
```

---

## Performance Optimization

### CDN Caching

Vercel Edge automatically caches:
- Static assets (CSS, JS): **1 year**
- HTML pages: **No cache** (always fresh)
- API routes: **No cache**

### Image Optimization

Images from `kitchen.club-now.com` are served via Cloudflare CDN.

**Best Practices**:
- Compress before upload (`browser-image-compression`)
- Use WebP format when possible
- Lazy load with `react-intersection-observer`

---

## Security Hardening

### HTTPS Enforcement

Vercel automatically enforces HTTPS. HTTP requests → 301 redirect to HTTPS.

### Security Headers

Add to `next.config.mjs`:

```javascript
async headers() {
  return [
    {
      source: '/:path*',
      headers: [
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' }
      ]
    }
  ];
}
```

---

## Troubleshooting

### Build Failures

**Error**: `Module not found: Can't resolve '...'`
- **Fix**: Check imports, run `npm install`

**Error**: `Type error: ...`
- **Fix**: Run `npm run lint` locally, fix TypeScript errors

### Deployment Stuck

1. Check Vercel dashboard for logs
2. Cancel deployment
3. Re-deploy from Git commit

### Runtime Errors

Check **Vercel Runtime Logs**:
Dashboard → Deployments → Logs tab

---

*Per setup locale, vedere [SETUP.md](./SETUP.md).*
