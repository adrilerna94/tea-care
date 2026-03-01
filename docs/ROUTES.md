# tea-care Routes

## Route Tree

```
# app/
# ├── layout.tsx
# ├── (landing)/
# │   ├── layout.tsx
# │   └── page.tsx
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
# │  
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

## Route Groups

- `(landing)`
  Contains the public landing page and the home layout for marketing content.

- `(auth)`
  Contains login and registration screens. These are UI-only and do not implement authentication yet.

- `(protected)`
  Contains the authenticated experience, including the dashboard overview, activities, SOS, and admin features.
