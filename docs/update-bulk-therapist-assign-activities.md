# Asignación de Actividades — Vista Terapeuta

Documentación del módulo de asignación de actividades en la vista del terapeuta,
incluyendo los tres flujos disponibles: asignación simple, asignación masiva (POST)
y actualización masiva (PUT).

---

## Estructura de archivos

```
app/(protected)/activities/
├── types/index.ts                         ← Tipos compartidos (DTOs, envelopes, etc.)
└── _views/therapist/
    ├── actions.ts                         ← Server Actions ('use server')
    ├── schemas/assign-activity-schema.ts  ← Schemas Zod de validación
    └── components/
        ├── therapist-activities-client.tsx        ← Coordinador principal (Client)
        ├── assign-activity-dialog.tsx             ← Asignación simple — búsqueda global (desktop)
        ├── assign-activity-drawer.tsx             ← Asignación simple — búsqueda global (mobile)
        ├── assign-activity-direct-dialog.tsx      ← Asignación directa sobre actividad (desktop)
        ├── assign-activity-direct-drawer.tsx      ← Asignación directa sobre actividad (mobile)
        ├── bulk-assign-dialog.tsx                 ← Asignación/edición masiva (desktop)
        ├── bulk-assign-drawer.tsx                 ← Asignación/edición masiva (mobile)
        └── bulk-assign-stepper/
            ├── bulk-assign-stepper.tsx            ← Indicador de pasos
            ├── bulk-assign-step-activities.tsx    ← Paso 1: selección de actividades
            ├── bulk-assign-step-carers.tsx        ← Paso 2: cuidadores por actividad
            └── bulk-assign-step-summary.tsx       ← Paso 3: resumen antes de confirmar
```

---

## Tipos relevantes

Todos los tipos viven en `app/(protected)/activities/types/index.ts`.

### Entidades principales

```typescript
// Una asignación existente (cuidador asignado a una actividad)
interface CarerAssignment {
  carerId: string
  carerFullName: string
  carerEmail: string
  userActivityId: string // PK de la relación en BD
  childId?: string | null
  childFullName?: string | null
  currentStatus?: ActivityStatus
  progressPercentage: number
  totalLogs: number
  // ...contadores de estado
}

// Vista completa de una actividad desde el terapeuta
interface TherapistActivityView {
  activityId: string
  therapistId: string
  title: string
  categoryId: number
  categoryName: string
  carerAssignments: CarerAssignment[]
  totalAssigned: number
  avgProgress: number
  // ...contadores de estado
}
```

### DTOs de asignación masiva

```typescript
// Ítem de asignación individual
interface BulkAssignmentItemDto {
  activityId: string
  userId: string
  childId?: string | null
}

// Body del POST /useractivities/bulk
interface BulkAssignActivityDto {
  assignments: BulkAssignmentItemDto[]
}

// Resultado por ítem (POST)
interface BulkAssignmentResultDto {
  activityId: string
  userId: string
  childId?: string | null
  userActivityId?: string | null
  status: 'created' | 'already_exists' | 'failed'
  errorCode?: string | null
  errorMessage?: string | null
}

// Respuesta completa del POST /useractivities/bulk
interface BulkAssignActivityResponseDto {
  created: number
  alreadyExists: number
  failed: number
  results: BulkAssignmentResultDto[]
}
```

### DTOs de actualización masiva (añadidos en esta iteración)

```typescript
// Body del PUT /useractivities/bulk
interface BulkUpdateActivityRequest {
  createdBy: string // UUID del terapeuta propietario
  assignments: BulkAssignmentItemDto[] // estado DESEADO completo
}

// Estado de cada ítem (PUT)
type BulkUpdateStatus = 'created' | 'deactivated' | 'unchanged' | 'failed'

// Resultado por ítem (PUT)
interface BulkUpdateResultItem {
  activityId: string
  userId: string
  childId: string | null
  userActivityId: string | null
  status: BulkUpdateStatus
  errorCode: string | null
  errorMessage: string | null
}

// Respuesta completa del PUT /useractivities/bulk (HTTP 207)
interface BulkUpdateActivityResponse {
  created: number
  deactivated: number
  unchanged: number
  failed: number
  results: BulkUpdateResultItem[]
}
```

---

## Server Actions (`actions.ts`)

Todas las acciones usan `apiFetch` de `@/lib/api-fetch` y llaman a `revalidatePath('/activities')` al finalizar. La ruta base NO lleva el prefijo `/api/v1` (lo añade el cliente interno).

### `assignActivityAction`

Asigna un cuidador a una actividad de forma individual.

```typescript
assignActivityAction(dto: CreateUserActivityDto): Promise<string>
// POST /useractivities
// Devuelve el ID de la nueva UserActivity creada
```

### `unassignActivityAction`

Elimina una asignación individual (soft-delete en backend).

```typescript
unassignActivityAction(userActivityId: string): Promise<void>
// DELETE /useractivities/:id
```

### `bulkAssignActivitiesAction`

Crea múltiples asignaciones en una sola llamada. Ideal para el flujo de asignación masiva inicial cuando ninguno de los pares `(usuario, actividad)` existe todavía.

```typescript
bulkAssignActivitiesAction(dto: BulkAssignActivityDto): Promise<BulkAssignActivityResponseDto>
// POST /useractivities/bulk
// Respuesta 200 con contadores created / alreadyExists / failed
```

### `bulkUpdateActivitiesAction` ← _nuevo_

Actualiza el estado completo de asignaciones para los pares `(userId, childId)` incluidos. Lo que no aparezca en `assignments` se desactivará (soft-delete). El backend devuelve HTTP **207** (Multi-Status), que la Fetch API trata como `ok = true`, por lo que `apiFetch` lo procesa sin cambios.

```typescript
bulkUpdateActivitiesAction(dto: BulkUpdateActivityRequest): Promise<BulkUpdateActivityResponse>
// PUT /useractivities/bulk
// Política: AdminOrTherapist
// Máximo 50 items por llamada
// Respuesta 207 con contadores created / deactivated / unchanged / failed
```

**Reglas de negocio:**

- `createdBy` es el UUID del terapeuta propietario de las asignaciones originales.
- El array `assignments` representa el **estado deseado completo** para los pares incluidos.
- Todo par presente en la BD pero ausente del payload queda desactivado.
- Si `response.success === false` la acción lanza `Error(response.message)`.

---

## Schemas Zod (`schemas/assign-activity-schema.ts`)

```typescript
// Schema para asignación individual
createUserActivitySchema // { userId, activityId, childId? }

// Schema para asignación masiva POST
bulkAssignActivitySchema // { assignments: [{ activityId, userId, childId? }] }
// min 1 — max 50 items

// Schema para actualización masiva PUT  ← nuevo
bulkUpdateActivitySchema // { createdBy, assignments: [{ activityId, userId, childId? }] }
// min 1 — max 50 items
```

---

## Flujo 1 — Asignación simple desde búsqueda global

**Componentes:** `AssignActivityDialog` / `AssignActivityDrawer`  
**Activado desde:** botón "Asignar actividad" en la toolbar global  
**Endpoint:** `POST /useractivities/bulk` + `DELETE /useractivities/:id`

### Comportamiento

1. El terapeuta busca una actividad por nombre (hook `useAssignActivitySearch`).
2. Selecciona la actividad → el componente detecta `mode`:
   - `'assign'` si `carerAssignments.length === 0`
   - `'edit'` si ya tiene cuidadores asignados
3. En modo `assign`: los cuidadores marcados se añaden via `bulkAssignActivitiesAction`.
4. En modo `edit`: se calcula el diff `addedCarerIds` / `removedCarerIds`:
   - Los añadidos → `bulkAssignActivitiesAction`
   - Los eliminados → `unassignActivityAction` por cada `userActivityId`
5. Toast de éxito/error al finalizar.

### Props principales

| Prop         | Tipo                      | Descripción                   |
| ------------ | ------------------------- | ----------------------------- |
| `open`       | `boolean`                 | Visibilidad del dialog        |
| `onClose`    | `() => void`              | Callback de cierre            |
| `activities` | `TherapistActivityView[]` | Lista completa de actividades |
| `carers`     | `CarerWithChildren[]`     | Cuidadores activos            |

---

## Flujo 2 — Asignación directa sobre una actividad concreta

**Componentes:** `AssignActivityDirectDialog` / `AssignActivityDirectDrawer`  
**Activado desde:** menú de acciones de cada fila/card (botones Asignar / Editar / Eliminar)  
**Endpoint:** `POST /useractivities/bulk` + `DELETE /useractivities/:id`

### Diferencia clave con el Flujo 1

La actividad ya está fijada al abrir el dialog; no hay paso de búsqueda. El prop `mode` viene explícito del padre (`'assign'` | `'edit'`).

Este componente tiene su propio `useOptimistic` local que actualiza `carerAssignments` de la actividad seleccionada y propaga el estado actualizado via `onSuccess(updated: TherapistActivityView)` al componente padre, que actualiza el slide-over/drawer de detalle si la actividad seleccionada coincide.

### Props principales

| Prop        | Tipo                                       | Descripción                      |
| ----------- | ------------------------------------------ | -------------------------------- |
| `activity`  | `TherapistActivityView`                    | Actividad destino                |
| `mode`      | `AssignDialogMode`                         | `'assign'` o `'edit'`            |
| `open`      | `boolean`                                  | Visibilidad                      |
| `carers`    | `CarerWithChildren[]`                      | Cuidadores activos               |
| `onClose`   | `() => void`                               | Callback de cierre               |
| `onSuccess` | `(updated: TherapistActivityView) => void` | Propaga la actividad actualizada |

---

## Flujo 3 — Asignación masiva (POST bulk)

**Componentes:** `BulkAssignDialog` / `BulkAssignDrawer`  
**Activado desde:** banner de selección múltiple en tabla/grid  
**Endpoint:** `POST /useractivities/bulk`

### Stepper de 3 pasos

| Paso | Componente                 | Descripción                                          |
| ---- | -------------------------- | ---------------------------------------------------- |
| 1    | `BulkAssignStepActivities` | Selección de actividades (lista con checkboxes)      |
| 2    | `BulkAssignStepCarers`     | Asignación de cuidadores + hijos por actividad       |
| 3    | `BulkAssignStepSummary`    | Resumen de todas las asignaciones antes de confirmar |

### Estado interno

```typescript
// Set de IDs de actividades seleccionadas en el paso 1
localSelectedActIds: Set<string>

// Mapa tridimensional: actividad → cuidador → Set<childId>
assignmentMap: BulkAssignmentMap
// type BulkAssignmentMap = Record<string, Record<string, Set<string>>>
```

> **Nota:** En el paso 2, solo se pueden asignar cuidadores que tengan al menos un niño asociado (`carer.children.length > 0`). Los cuidadores sin niños quedan deshabilitados.

### Transform a payload

```typescript
// assignmentMap → BulkAssignmentItemDto[]
flatAssignments = selectedActivities.flatMap((a) =>
  Object.entries(assignmentMap[a.activityId]).flatMap(([carerId, children]) =>
    [...children].map((childId) => ({
      activityId: a.activityId,
      userId: carerId,
      childId,
    })),
  ),
)
```

### Props principales

| Prop                     | Tipo                                       | Descripción                                 |
| ------------------------ | ------------------------------------------ | ------------------------------------------- |
| `open`                   | `boolean`                                  | Visibilidad                                 |
| `onClose`                | `() => void`                               | Callback de cierre                          |
| `preselectedActivityIds` | `Set<string>`                              | IDs preseleccionados desde la tabla         |
| `activities`             | `TherapistActivityView[]`                  | Lista completa de actividades               |
| `carers`                 | `CarerWithChildren[]`                      | Todos los cuidadores (incluyendo inactivos) |
| `onSuccess`              | `() => void`                               | Limpia selección y cierra                   |
| `onBulkUpdate?`          | `(dto: BulkUpdateActivityRequest) => void` | Handler para modo edición (PUT)             |

---

## Flujo 4 — Actualización masiva / Modo edición (PUT bulk) ← _nuevo_

**Componentes:** `BulkAssignDialog` / `BulkAssignDrawer` (mismo componente, modo distinto)  
**Activado desde:** automáticamente cuando alguna de las actividades preseleccionadas ya tiene `carerAssignments.length > 0`  
**Endpoint:** `PUT /useractivities/bulk`

### Detección de modo edición

```typescript
const isEditMode = useMemo(
  () => selectedActivities.some((a) => a.carerAssignments.length > 0),
  [selectedActivities],
)
```

Si alguna actividad preseleccionada ya tiene asignaciones, el dialog entra en **modo edición**.

### Pre-población del stepper

Al abrir el dialog con `isEditMode === true`, el `assignmentMap` se inicializa con las asignaciones existentes:

```typescript
// Ejecutado en el useEffect de apertura
const preselected = activities.filter((a) => preselectedActivityIds.has(a.activityId))
const hasExisting = preselected.some((a) => a.carerAssignments.length > 0)

if (hasExisting) {
  const initialMap: BulkAssignmentMap = {}
  preselected.forEach((a) => {
    const carerMap: Record<string, Set<string>> = {}
    a.carerAssignments.forEach((ca) => {
      if (ca.childId) {
        // solo se pre-populan asignaciones con childId no nulo
        carerMap[ca.carerId] ??= new Set<string>()
        carerMap[ca.carerId].add(ca.childId)
      }
    })
    initialMap[a.activityId] = carerMap
  })
  setAssignmentMap(initialMap)
}
```

> Las asignaciones con `childId = null` no aparecen pre-marcadas en el stepper porque el
> UI del paso 2 solo permite seleccionar por hijo individual. Sin embargo, quedarán fuera
> del payload PUT si el usuario no las selecciona manualmente.

### Submit según modo

```typescript
if (isEditMode && onBulkUpdate) {
  // PUT — reconciliación completa
  const therapistId = activities[0]?.therapistId ?? ''
  onBulkUpdate({ createdBy: therapistId, assignments: dtoAssignments })
  onSuccess()
} else {
  // POST — creación (flujo existente sin cambios)
  const result = await bulkAssignActivitiesAction({ assignments: dtoAssignments })
  // ...toast
  onSuccess()
}
```

### Cambios visuales en modo edición

| Elemento                 | Modo creación          | Modo edición                     |
| ------------------------ | ---------------------- | -------------------------------- |
| Título h2                | Paso 1–3 del stepper   | "Editar asignaciones"            |
| Botón confirmar (paso 3) | "Confirmar asignación" | "Guardar cambios" + icono `Save` |

---

## Coordinador principal — `therapist-activities-client.tsx`

Componente cliente que orquesta todos los flujos. Recibe `initialActivities` y `carersWithChildren` como props del Server Component padre.

### Estado optimista

```typescript
const [optimisticActivities, updateOptimisticActivities] = useOptimistic(
  initialActivities,
  optimisticReducer,
)
```

El reducer solo gestiona el caso `'bulkUpdate'` por ahora:

```typescript
type OptimisticAction = { type: 'bulkUpdate'; bulkResults: BulkUpdateResultItem[] }

// Para cada resultado del PUT:
// - status 'created'     → añade un CarerAssignment provisional a la actividad
// - status 'deactivated' → filtra el CarerAssignment por userActivityId
// - status 'unchanged' / 'failed' → sin cambios en el estado local
```

La lista se refresca de forma definitiva via `revalidatePath('/activities')` ejecutado en la server action.

### Handler `handleBulkUpdate`

```typescript
const handleBulkUpdate = useCallback(
  (dto: BulkUpdateActivityRequest) => {
    startTransition(async () => {
      const result = await bulkUpdateActivitiesAction(dto)
      updateOptimisticActivities({ type: 'bulkUpdate', bulkResults: result.results })
      handleBulkUpdateToast(result)
    })
  },
  [startTransition, updateOptimisticActivities, toast],
)
```

### Toast diferenciado para el PUT

| Situación                                                           | Toast                                                            |
| ------------------------------------------------------------------- | ---------------------------------------------------------------- |
| `failed === 0`                                                      | Resumen de añadidas / eliminadas / sin cambios (o "Sin cambios") |
| Éxito parcial (`failed > 0` pero `created > 0` o `deactivated > 0`) | "Actualización parcial" + descripción de fallos                  |
| Fallo total                                                         | "No se pudo actualizar las asignaciones"                         |

---

## Resumen de endpoints utilizados

| Método   | Ruta                   | Action                       | Flujo                          |
| -------- | ---------------------- | ---------------------------- | ------------------------------ |
| `POST`   | `/useractivities`      | `assignActivityAction`       | Asignación individual          |
| `DELETE` | `/useractivities/:id`  | `unassignActivityAction`     | Eliminar asignación individual |
| `POST`   | `/useractivities/bulk` | `bulkAssignActivitiesAction` | Asignación masiva inicial      |
| `PUT`    | `/useractivities/bulk` | `bulkUpdateActivitiesAction` | Actualización masiva / edición |

> Todos los paths omiten el prefijo `/api/v1` — el cliente `apiFetch` lo gestiona internamente.
