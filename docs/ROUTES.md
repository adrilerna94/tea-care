# Routes — TEA Care

## Quick-reference table

| Route               | Page file                                   | Roles            | Description                   |
| ------------------- | ------------------------------------------- | ---------------- | ----------------------------- |
| `/`                 | `app/page.tsx`                              | Public           | Landing / home                |
| `/login`            | `app/(auth)/login/page.tsx`                 | Public           | Login                         |
| `/register`         | `app/(auth)/register/page.tsx`              | Public           | Register                      |
| `/dashboard`        | `app/(protected)/dashboard/page.tsx`        | All              | Dashboard                     |
| `/activities`       | `app/(protected)/activities/page.tsx`       | carer, therapist | Role-branched activities view |
| `/sos`              | `app/(protected)/sos/page.tsx`              | carer            | Crisis support                |
| `/carers`           | `app/(protected)/carers/page.tsx`           | therapist        | Carer directory               |
| `/therapists`       | `app/(protected)/therapists/page.tsx`       | carer            | Therapist directory with map  |
| `/access-denied`    | `app/(protected)/access-denied/page.tsx`    | All              | 403 error page                |
| `/admin/users`      | `app/(protected)/admin/users/page.tsx`      | admin            | User management               |
| `/admin/categories` | `app/(protected)/admin/categories/page.tsx` | admin            | Activity category management  |
| `/admin/roles`      | `app/(protected)/admin/roles/page.tsx`      | admin            | Role management               |
| `/admin/activities` | `app/(protected)/admin/activities/page.tsx` | admin            | Activity management           |

> **⏸️ `/dashboard`** — Ruta definida en el router pero vista no implementada por limitaciones
> de tiempo en esta iteración. Candidata para incluir en el siguiente ciclo de desarrollo.

## Route groups

- `(auth)` — Unauthenticated screens. Login redirects already-authenticated users based on role.
- `(protected)` — All routes require a valid session (`requireAuth()` in `app/(protected)/layout.tsx`).
  The admin sub-group additionally enforces `requireRole(['admin'])`.

## Auth guards

`server/auth/session.ts` exports:

- `requireAuth()` — redirects to `/login` when no session cookie is present
- `requireRole(roles[])` — redirects to `/access-denied` when the session role is not in the allowed list

```typescript
import { requireAuth, requireRole } from '@/server/auth/session'

// any authenticated user
const session = await requireAuth()

// specific roles
const session = await requireRole(['admin'])
const session = await requireRole(['carer', 'therapist'])
```

## Mock Data API (Next.js API Routes — temporal)

> **⚠️ API temporal de desarrollo**  
> Estas rutas son handlers de Next.js (`/api/*`) que actúan como una **Mock Data API temporal**.
> Fueron creadas para que el frontend pudiera avanzar de forma independiente mientras los endpoints
> reales del backend estaban en desarrollo. Devuelven datos estáticos o semi-estáticos que simulan
> las respuestas del backend real.
>
> **Estado:** Una vez que un endpoint del backend quede estable, la ruta mock correspondiente
> debe eliminarse y la llamada en el frontend apuntar directamente al backend (a través del BFF de sesión).
>
> **No exponen lógica de negocio real ni acceden a la base de datos.**

| Ruta Next.js (`/api/...`)                             | Método               | Datos que simula                        | Endpoint backend real (destino final)                    | Estado         |
| ----------------------------------------------------- | -------------------- | --------------------------------------- | -------------------------------------------------------- | -------------- |
| `/api/v1/carer/[carerId]/activities`                  | GET                  | Lista de actividades asignadas al carer | `GET /api/v1/carer/{carerId}/activities`                 | 🟡 Mock activo |
| `/api/v1/carer/[carerId]/activities/[userActivityId]` | GET / DELETE         | Detalle y eliminación de user-activity  | `GET/DELETE /api/v1/carer/{carerId}/activities/{id}`     | 🟡 Mock activo |
| `/api/v1/carer/[carerId]/children`                    | GET / POST           | Lista y creación de hijos del carer     | `GET/POST /api/v1/carer/{carerId}/children`              | 🟡 Mock activo |
| `/api/v1/carer/[carerId]/children/[childId]`          | GET / PATCH / DELETE | Detalle y edición de hijo               | `GET/PATCH/DELETE /api/v1/carer/{carerId}/children/{id}` | 🟡 Mock activo |
| `/api/v1/carer/[carerId]/children/bulk`               | POST                 | Creación masiva de hijos con asignación | `POST /api/v1/carer/{carerId}/children/bulk`             | 🟡 Mock activo |
| `/api/v1/carer/[carerId]/relationships`               | POST                 | Relación carer-hijo                     | `POST /api/v1/carer/{carerId}/relationships`             | 🟡 Mock activo |
| `/api/v1/carer/[carerId]/relationships/bulk`          | POST                 | Asignación masiva de relaciones         | `POST /api/v1/carer/{carerId}/relationships/bulk`        | 🟡 Mock activo |
| `/api/v1/therapist/[therapistId]/carers`              | GET                  | Lista de carers vinculados al terapeuta | `GET /api/v1/therapist/{therapistId}/carers`             | 🟡 Mock activo |
| `/api/v1/therapist/[therapistId]/carers/[carerId]`    | GET                  | Relación terapeuta-carer específica     | `GET /api/v1/therapist/{therapistId}/carers/{id}`        | 🟡 Mock activo |
| `/api/v1/relationships`                               | GET / POST           | Relaciones terapeuta-carer globales     | `GET/POST /api/v1/relationships`                         | 🟡 Mock activo |
| `/api/v1/relationships/[relationshipId]`              | PATCH                | Actualizar estado de relación           | `PATCH /api/v1/relationships/{id}`                       | 🟡 Mock activo |
| `/api/v1/children`                                    | POST                 | Crear hijo                              | `POST /api/v1/children`                                  | 🟡 Mock activo |
| `/api/v1/specialties`                                 | GET                  | Lista de especialidades de terapeutas   | `GET /api/v1/specialties`                                | 🟡 Mock activo |
| `/api/v1/therapists-directory`                        | GET                  | Directorio público de terapeutas        | `GET /api/v1/therapists-directory`                       | 🟡 Mock activo |
| `/api/v1/user-activities`                             | POST                 | Asignación de actividad a usuario       | `POST /api/v1/user-activities`                           | 🟡 Mock activo |
| `/api/v1/user-activities/[userActivityId]/logs`       | GET / POST           | Logs de progreso de una actividad       | `GET/POST /api/v1/user-activities/{id}/logs`             | 🟡 Mock activo |
| `/api/v1/user-activities/[userActivityId]/favorite`   | PATCH                | Toggle de favorito                      | `PATCH /api/v1/user-activities/{id}/favorite`            | 🟡 Mock activo |

**Leyenda de estado:**

- 🟡 Mock activo — backend aún no tiene este endpoint listo
- ✅ Migrado — el frontend ya apunta al backend real; esta ruta puede eliminarse
- 🗑️ Eliminada — mock retirado

## Adding a new route

1. Create a folder under `app/(protected)/<feature>/` with `page.tsx`.
2. Apply the appropriate guard (`requireAuth` or `requireRole`) in the page or its group layout.
3. Add the route to the quick-reference table above.
4. Add a navigation link in `auth/utils.ts → getSidebarLinks()` if needed.
