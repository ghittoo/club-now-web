# Coding Standards - Club Now

Best practices e convenzioni per lo sviluppo del progetto Club Now.

## File Organization

### Directory Structure

```
src/
├── app/                    # Next.js App Router
│   ├── [locale]/          # i18n routes
│   │   ├── (route-groups)/ # Organizing routes
│   │   └── page.tsx       # Pages
│   └── layout.tsx         # Root layout
├── components/            # React components
│   ├── ComponentName/
│   │   ├── ComponentName.tsx
│   │   └── ComponentName.module.css
├── types/                 # TypeScript types
├── utils/                 # Utility functions
└── messages/              # i18n translations
```

---

## Naming Conventions

### Files & Directories

| Type | Convention | Example |
|------|------------|---------|
| **Components** (React) | PascalCase | `ClubCard.tsx` |
**Pages** (Next.js) | lowercase | `page.tsx`, `layout.tsx` |
| **Utils** | camelCase | `validator.ts`, `actions_authentication.ts` |
| **Types** | PascalCase | `ClubData.ts`, `EventData.ts` |
| **CSS Modules** | kebab-case | `club-card.module.css` |
| **Route Groups** | (kebab-case) | `(account-pages)`, `(home-search)` |

### Variables & Functions

```typescript
// Variables: camelCase
const userId = "123";
const clubCardData = {...};

// Constants: UPPER_SNAKE_CASE
const MAX_UPLOAD_SIZE = 10 * 1024 * 1024; // 10MB
const API_TIMEOUT = 30000;

// Functions: camelCase
function validateEmail(email: string): boolean { }
const fetchClubData = async (id: string) => { };

// Classes: PascalCase
class ClubDataService { }
export default class AccountStatus { }

// Interfaces/Types: PascalCase
interface ClubCardProps { }
type UserRole = 0 | 1;
```

---

## TypeScript Best Practices

### Strict Mode

**Always use TypeScript strict mode** (configured in `tsconfig.json`):

```json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true
  }
}
```

### Type vs Interface

**Use `interface` for**:
- Object shapes (React props, data models)
- When extension is expected

```typescript
interface ClubCardProps {
  club: ClubData;
  onFavorite?: () => void;
}

interface ExtendedProps extends ClubCardProps {
  showRating: boolean;
}
```

**Use `type` for**:
- Unions, intersections, primitives
- Mapped types

```typescript
type UserRole = 0 | 1;
type Status = 'idle' | 'loading' | 'success' | 'error';
type Nullable<T> = T | null;
```

### Avoid `any`

❌ **Bad**:
```typescript
function process(data: any) { }
```

✅ **Good**:
```typescript
function process(data: unknown) {
  if (typeof data === 'string') {
    // Type narrowing
  }
}

// Or use generics
function process<T>(data: T): T { }
```

---

## React Component Standards

### Component Structure

```typescript
// 1. Imports
import { useState } from 'react';
import styles from './ClubCard.module.css';
import type { ClubData } from '@/types/Club/ClubData';

// 2. Types/Interfaces
interface ClubCardProps {
  club: ClubData;
  variant?: 'default' | 'compact';
}

// 3. Component
export default function ClubCard({ club, variant = 'default' }: ClubCardProps) {
  // 3a. Hooks
  const [isFavorite, setIsFavorite] = useState(club.isFavorite);
  
  // 3b. Handlers
  const handleFavorite = () => {
    setIsFavorite(!isFavorite);
  };
  
  // 3c. Render
  return (
    <div className={styles.card}>
      {/* JSX */}
    </div>
  );
}
```

### Server vs Client Components

**Server Component** (default):
```typescript
// NO "use client" directive
export default async function ClubPage({ params }: { params: { id: string } }) {
  const club = await fetchClub(params.id); // Server-side fetch
  return <ClubDetails club={club} />;
}
```

**Client Component**:
```typescript
'use client';  // Required for interactivity

import { useState } from 'react';

export default function FavoriteButton() {
  const [liked, setLiked] = useState(false);
  
  return <button onClick={() => setLiked(!liked)}>❤️</button>;
}
```

**Rule of Thumb**:
- Use Server Components by default
- Use Client Components only when needed: `useState`, `useEffect`, event handlers

---

## CSS & Styling

### CSS Modules

```typescript
// ClubCard.tsx
import styles from './ClubCard.module.css';

<div className={styles.container}>
  <h2 className={styles.title}>{club.name}</h2>
</div>
```

```css
/* ClubCard.module.css */
.container {
  border-radius: var(--button-radius);
  background: var(--background-secondary);
}

.title {
  color: var(--primary-text);
  font-size: 1.25rem;
}
```

### CSS Variables

Use global CSS variables from `globals.css`:

```css
:root {
  --background-primary: black;
  --background-secondary: #171717;
  --primary-text: white;
  --secondary-text: #AAAAAA;
  --red: #ff3b30;
  --blue: rgb(0, 145, 255);
  --button-radius: 16px;
}
```

---

## API & Data Fetching

### Server-Side Fetching

```typescript
// In Server Component
async function getClub(id: string): Promise<ClubData> {
  const res = await fetch(`${URLs.backend}/api/Club/${id}`, {
    next: { revalidate: 3600 } // Cache 1 hour
  });
  
  if (!res.ok) throw new Error('Failed to fetch club');
  return res.json();
}
```

### Client-Side Fetching

```typescript
'use client';

import { useState, useEffect } from 'react';

export default function Events() {
  const [events, setEvents] = useState([]);
  
  useEffect(() => {
    fetch(`${URLs.backend}/api/Search/Events`)
      .then(res => res.json())
      .then(data => setEvents(data.events));
  }, []);
  
  return <EventsList events={events} />;
}
```

---

## Error Handling

### Try-Catch Blocks

```typescript
async function fetchData() {
  try {
    const data = await fetch(url);
    return await data.json();
  } catch (error) {
    console.error('Fetch failed:', error);
    // Log to monitoring service (Sentry)
    throw new Error('Data fetch failed');
  }
}
```

### Error Boundaries

```typescript
// error.tsx (Next.js convention)
'use client';

export default function Error({ error, reset }: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div>
      <h2>Something went wrong!</h2>
      <button onClick={reset}>Try again</button>
    </div>
  );
}
```

---

## Code Comments

### When to Comment

✅ **Do comment**:
- Complex business logic
- Non-obvious TypeScript types
- Workarounds or hacks
- API contracts

```typescript
/**
 * Compresses image before upload to reduce bandwidth.
 * Target: 1MB max, quality 0.8
 * @param file - Raw image file
 * @returns Compressed blob
 */
async function compressImage(file: File): Promise<Blob> {
  return imageCompression(file, {
    maxSizeMB: 1,
    maxWidthOrHeight: 1920
  });
}
```

❌ **Don't comment**:
- Obvious code
- Self-explanatory names

```typescript
// ❌ Bad
// Increment counter by 1
counter++;

// ✅ Good (no comment needed)
counter++;
```

---

## Git Commit Conventions

### Commit Message Format

Follow **Conventional Commits**:

```
<type>(<scope>): <subject>

<body>
```

**Types**:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Formatting (no code change)
- `refactor`: Code restructuring
- `test`: Adding tests
- `chore`: Maintenance

**Examples**:
```bash
git commit -m "feat(club): add favorite button to club cards"
git commit -m "fix(auth): resolve token validation bug"
git commit -m "docs(api): update API specification"
```

---

## Testing Standards

### Unit Tests (Recommended Setup)

```typescript
// __tests__/components/ClubCard.test.tsx
import { render, screen } from '@testing-library/react';
import ClubCard from '@/components/ClubCard/ClubCard';

describe('ClubCard', () => {
  it('renders club name', () => {
    const mockClub = { name: 'Test Club', ... };
    render(<ClubCard club={mockClub} />);
    
    expect(screen.getByText('Test Club')).toBeInTheDocument();
  });
});
```

---

## Performance Best Practices

### Image Optimization

```typescript
// ✅ Use lazy loading
import { useInView } from 'react-intersection-observer';

const { ref, inView } = useInView({ triggerOnce: true });

<div ref={ref}>
  {inView && <img src={club.image} alt={club.name} />}
</div>
```

### Memoization

```typescript
import { useMemo } from 'react';

const expensiveValue = useMemo(() => {
  return computeExpensiveValue(data);
}, [data]); // Only recompute when data changes
```

---

## Security

### Input Sanitization

```typescript
import DOMPurify from 'isomorphic-dompurify';

const sanitizedHTML = DOMPurify.sanitize(userInput);
```

### Avoid Inline Secrets

❌ **Never**:
```typescript
const API_KEY = "sk_live_12345..."; // Public repo!
```

✅ **Use env vars**:
```typescript
const API_KEY = process.env.NEXT_PUBLIC_API_KEY;
```

---

*Per setup ambiente, vedere [SETUP.md](./SETUP.md). Per deployment, [DEPLOYMENT.md](./DEPLOYMENT.md).*
