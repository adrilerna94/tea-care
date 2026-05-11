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
# app/
# |__ page.tsx
# |__ layout.tsx
# |
# ├── (auth)/
# │   ├── login/
# │   │   └── page.tsx
# │   └── register/
# │       └── page.tsx
# ├── (protected)/
# │   ├── layout.tsx
# │   ├── dashboard/
# │   │   └── page.tsx
# │   ├── activities/
# │   │   ├── page.tsx
# │   │   ├── data.ts
# │   │   ├── actions.ts
# │   │   ├── types/
# │   │   │   └── index.ts
# │   │   ├── components/
# │   │   ├── new/
# │   │   │   └── page.tsx
# │   │   ├── [id]/
# │   │   │   └── page.tsx
# │   │   └── [id]/edit/
# │   │       └── page.tsx
# │   ├── sos/
# │   │   ├── page.tsx
# │   │   ├── data.ts
# │   │   ├── actions.ts
# │   │   ├── types/
# │   │   │   └── index.ts
# │   │   ├── breath/
# │   │   │   └── page.tsx
# │   │   ├── therapists/
# │   │   │   └── page.tsx
# │   │   └── rest/
# │   │       └── page.tsx
# │   └── admin/
# │       ├── users/
# │       │   ├── page.tsx
# │       │   ├── data.ts
# │       │   └── actions.ts
# │       ├── categories/
# │       │   ├── page.tsx
# │       │   ├── data.ts
# │       │   ├── actions.ts
# │       │   ├── types/
# │       │   │   └── index.ts
# │       │   └── components/
# │       │
# │       ├── roles/
# │       │   ├── page.tsx
# │       │   ├── data.ts
# │       │   └── types/
# │       │       └── index.ts
# │       └── activities/
# │           └── page.tsx
# ├── globals.css
# └── favicon.ico
```

## Backend

The backend lives in a separate repository.

| | |
|---|---|
| **Repo** | [github.com/qalcaraz/TEACare.Backend](https://github.com/qalcaraz/TEACare.Backend) |
| **Stack** | .NET Core + PostgreSQL + Supabase |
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

## Conventions

- Server Components by default in `app/`.
- Add `"use client"` only when hooks or browser APIs are needed.
- No Next.js API routes in this repo (do not use `app/api`).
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

| Variable | Description |
|---|---|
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
