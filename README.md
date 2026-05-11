# tea-care

Web app to support caregivers and therapists of children with ASD (TEA). This is a Final Degree Project (TFG).

## Tech Stack

- Next.js (App Router)
- React
- TypeScript
- TailwindCSS
- Vercel (deployment)
- Backend is a separate repository (.NET Core + PostgreSQL + Supabase) — [repo](https://github.com/qalcaraz/TEACare.Backend) · [API docs (Swagger)](https://teacare.duckdns.org/index.html)

## Architecture Overview

- Route groups
  - `(landing)` is the public landing experience.
  - `(auth)` contains login and registration UI.
  - `(protected)` is the authenticated area with feature routes and admin pages.
- Role-aware dashboard layout
  - Sidebar items will adjust by role (stubbed in UI for now).
- Data and mutations
  - `data.ts` contains typed read helpers (GET-style).
  - `actions.ts` contains Server Actions for mutations (`"use server"`).
- Feature structure
  - Each feature owns its `types/` and `components/`.
  - Shared UI lives in `components/ui`, `components/layout`, `components/shared`.

## Folder Structure

```
TEACare.Frontend/
├── app/                           # Next.js App Router
│   ├── (auth)/                    # Public routes — login / register
│   │   ├── login/
│   │   └── register/
│   ├── (protected)/               # Authenticated routes
│   │   ├── layout.tsx             # Applies requireAuth()
│   │   ├── access-denied/
│   │   ├── activities/            # Role-branched activities view
│   │   │   ├── _shared/           # Components shared between carer/therapist
│   │   │   └── _views/
│   │   │       ├── carer/
│   │   │       └── therapist/
│   │   ├── admin/
│   │   │   ├── activities/
│   │   │   ├── categories/
│   │   │   ├── roles/
│   │   │   └── users/
│   │   ├── carers/                # Carer directory (therapist only)
│   │   ├── dashboard/
│   │   ├── sos/                   # Crisis support (carer only)
│   │   └── therapists/            # Therapist directory with map (carer only)
│   ├── api/v1/                    # BFF proxy routes to .NET backend
│   ├── components/
│   ├── layout.tsx                 # Root layout — mounts <Toaster />
│   ├── page.tsx                   # Landing page
│   └── globals.css                # Tailwind directives only
├── auth/                          # Client-side auth utilities and types
├── certificates/                  # Local HTTPS certificates (gitignored)
├── components/
│   └── ui/                        # Reusable UI components (see docs/FRONTEND_GUIDE.md)
├── docs/
│   ├── FRONTEND_GUIDE.md
│   ├── ROUTES.md
│   └── setup.md
├── hooks/                         # Custom React hooks
├── lib/                           # Utilities and API helpers
├── public/
│   ├── pictures/
│   └── sounds/                    # Audio files for SOS breathing exercises
├── schema/                        # Zod schemas
├── server/
│   ├── auth/                      # getSession, requireAuth, requireRole
│   └── bff/                       # BFF config and upstream HTTP client
├── types/
│   └── api.ts                     # Global domain types
├── .env.local.example
├── eslint.config.mjs
├── next.config.mjs
├── package.json
├── server.ts                      # Custom HTTPS server for local builds
├── tailwind.config.mjs
└── tsconfig.json
```

## Backend

The backend lives in a separate repository.

|              |                                                                                       |
| ------------ | ------------------------------------------------------------------------------------- |
| **Repo**     | [github.com/qalcaraz/TEACare.Backend](https://github.com/qalcaraz/TEACare.Backend)    |
| **Stack**    | .NET Core + PostgreSQL + Supabase                                                     |
| **API docs** | [teacare.duckdns.org/index.html](https://teacare.duckdns.org/index.html) (Swagger UI) |

Set `NEXT_PUBLIC_API_BASE_URL=https://teacare.duckdns.org` in your `.env.local` to point this frontend at the live backend.

## Development Setup

- Recommended Node.js: 18+ (or 20+)
- Install dependencies:

```bash
npm install
```

- Run the dev server:

```bash
npm run dev
```

- Environment variables:
  - Copy `.env.local.example` to `.env.local` and fill values.
  - Current variables:
    - `NEXT_PUBLIC_API_BASE_URL` (backend base URL; backend lives in a separate repo)

## Seguridad — BFF Session (`BFF_SESSION`)

TEA Care implementa un patrón **BFF (Backend For Frontend)** con sesión basada en cookies
como capa de seguridad entre el cliente y el backend real.

### ¿Qué es y por qué existe?

En lugar de que el frontend llame directamente a los endpoints del backend con tokens expuestos
en el cliente (localStorage, memoria JS), todas las peticiones autenticadas pasan por
**Server Functions de Next.js** que actúan de intermediario. La identidad del usuario
se mantiene en una **cookie HttpOnly firmada** (`BFF_SESSION`) que el servidor gestiona
y el cliente nunca puede leer ni manipular.

```
[Navegador / Cliente React]
        │
        │  fetch() — sin tokens visibles en el cliente
        ▼
[Next.js Server — BFF Layer]
   - Valida cookie BFF_SESSION (HttpOnly, Secure, SameSite=Strict)
   - Extrae el token de sesión del servidor (nunca expuesto al cliente)
   - Adjunta Authorization header al llamar al backend
        │
        │  HTTP con Bearer token real
        ▼
[Backend API — .NET Core]
```

### Beneficios de seguridad

| Amenaza                         | Sin BFF Session           | Con BFF Session                |
| ------------------------------- | ------------------------- | ------------------------------ |
| XSS roba token de autenticación | ✅ Posible (token en JS)  | ❌ Imposible (cookie HttpOnly) |
| CSRF                            | Requiere CORS configurado | Mitigado con SameSite=Strict   |
| Token expuesto en DevTools      | ✅ Visible en Network tab | ❌ Solo la cookie opaca        |
| Renovación de tokens            | Manual en cliente         | Transparente en servidor       |

### Cómo funciona en el código

```typescript
// Ejemplo: app/(protected)/activities/actions.ts (Server Action)
'use server'

import { cookies } from 'next/headers'
import { getBackendClient } from '@/server/bff'

export async function getCarerActivities(carerId: string) {
  const session = cookies().get('BFF_SESSION')
  if (!session) redirect('/login')

  // El cliente BFF adjunta el token real al header — nunca sale al browser
  const client = await getBackendClient(session.value)
  return client.get(`/api/v1/carer/${carerId}/activities`)
}
```

### Variables de entorno relacionadas

| Variable              | Descripción                                                  | Ejemplo                   |
| --------------------- | ------------------------------------------------------------ | ------------------------- |
| `BFF_SESSION_SECRET`  | Clave para firmar/verificar la cookie de sesión              | `openssl rand -base64 32` |
| `BFF_SESSION_MAX_AGE` | Duración de la sesión en segundos                            | `86400` (24h)             |
| `BACKEND_API_URL`     | URL base del backend real (solo accesible desde el servidor) | `http://localhost:8080`   |
| `BFF_SESSION_SECURE`  | Forzar cookie Secure (HTTPS) en producción                   | `true`                    |

> **⚠️ `BACKEND_API_URL` nunca debe ser una variable pública (`NEXT_PUBLIC_*`).**  
> Si está expuesta al cliente, cualquiera puede llamar al backend directamente, anulando el BFF.

### Relación con la Mock Data API

Durante el desarrollo, las rutas mock de Next.js (`/api/v1/*`) **no requieren** validación
de `BFF_SESSION` — devuelven datos estáticos para facilitar el desarrollo del frontend.
Cuando un endpoint mock se reemplaza por el backend real, la llamada **debe pasar por
una Server Action** que sí valide la sesión BFF.

```
Flujo desarrollo (mock):  fetch('/api/v1/carers/1/activities') → handler mock → datos estáticos
Flujo producción (real):  Server Action → valida BFF_SESSION → backend real → datos reales
```

### Referencias

- [Next.js Server Actions](https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions-and-mutations)
- [iron-session](https://github.com/vvo/iron-session) — librería recomendada para gestionar BFF_SESSION con cookies cifradas
- [BFF Pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/backends-for-frontends) — documentación del patrón

## Conventions

- Server Components by default in `app/`.
- Add `"use client"` only when hooks or browser APIs are needed.
- `app/api/v1/` contains internal BFF proxy routes — do not add business endpoints here.
- `data.ts` for reads; `actions.ts` for mutations (Server Actions).
- No business logic inside `components/ui`.
- Types live inside each feature folder under `types/`.
- Keep code minimal, accessible, and consistent.

## Deployment (Vercel)

**Live app:** [https://tea-care.vercel.app](https://tea-care.vercel.app)

The app is deployed on Vercel with automatic deployments on every push to `main`.

### Deploy steps

1. Create a new Vercel project and link this repo.
2. Set required environment variables in Vercel (same keys as `.env.local`).
3. Use the default Next.js build settings.
4. Every push to `main` triggers an automatic production deployment.

### Environment variables (Vercel)

| Variable                   | Description                                                 |
| -------------------------- | ----------------------------------------------------------- |
| `NEXT_PUBLIC_API_BASE_URL` | Base URL of the backend API — `https://teacare.duckdns.org` |

## Git Workflow (GitFlow-inspired)

### GitFlow

```mermaid
gitGraph
  commit id: "init"
  branch develop
  commit id: "baseline"
  branch feature/activities
  commit id: "activities"
  checkout develop
  merge feature/activities
  branch release/0.1.0
  commit id: "release prep"
  checkout main
  merge release/0.1.0 tag: "v0.1.0"
  checkout develop
  merge release/0.1.0
  branch hotfix/login
  commit id: "hotfix"
  checkout main
  merge hotfix/login tag: "v0.1.1"
  checkout develop
  merge hotfix/login
```

### Branch Strategy

- `main`: stable, always deployable
- `develop`: integration branch for features
- `feature/<short-name>`: new work (UI, routing, components, pages)
- `fix/<short-name>`: small fixes
- `chore/<short-name>`: tooling, docs, refactors

### Naming Conventions

- Use short, descriptive, kebab-case branch names, e.g.:
  - `feature/activities-filters`
  - `fix/login-form-validation`
  - `chore/update-readme`

### PR Rules

- Every PR targets `develop` (except hotfixes).
- Require at least 1 review when possible.
- Prefer small, focused PRs.

### Commit Message Convention

- `feat:` new features
- `fix:` bug fixes
- `chore:` tooling or cleanup
- `docs:` documentation
- `refactor:` non-functional code changes

### Working With This Repo's Structure

- Keep changes scoped to the feature you are working on.
  - Example: Activities work should stay within `app/(protected)/activities/*` and shared components only when necessary.
- Avoid mixing unrelated features in one PR.

### Release Flow

- When `develop` is stable, merge `develop` -> `main`.
- Tag releases optionally (e.g. `v0.1.0`).

### Hotfix Flow

- Create `hotfix/<short-name>` from `main`.
- Fix the issue, then merge back into `main` and `develop`.

### Example Workflow

```bash
# create feature branch
git checkout develop
git checkout -b feature/activities-filters

# work, then commit
git add app/(protected)/activities
git commit -m "feat: add activities filters UI"

# push and open PR
git push -u origin feature/activities-filters
# open PR -> target develop

# after approval, merge to develop
# then merge develop -> main for release
```

## Future Improvements

- Authentication integration
- API integration with backend repository
- RBAC enforcement
- Testing (unit and e2e)
- `/dashboard` — ⏸️ **Sin implementar** (prevista para próximas iteraciones)
