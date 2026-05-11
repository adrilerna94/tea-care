# Frontend Guide — TEA Care

> Guía de referencia para desarrolladores que trabajen en el frontend de TEA Care.
> Plataforma de gestión terapéutica para personas con Trastorno del Espectro Autista.

---

## 1. Stack Tecnológico

### Framework y Runtime

| Tecnología | Versión | Uso                                                        |
| ---------- | ------- | ---------------------------------------------------------- |
| Next.js    | 16.1.6  | Framework React con App Router                             |
| React      | 19.2.5  | UI library                                                 |
| TypeScript | 5.4.5   | Tipado estático (modo `strict`)                            |
| Node.js    | 22.6+   | Runtime — ejecuta TypeScript nativo sin compiladores extra |

### UI y Estilos

| Librería               | Versión | Uso                                                 |
| ---------------------- | ------- | --------------------------------------------------- |
| Tailwind CSS           | 3.4.4   | Utility-first CSS framework                         |
| Lucide React           | 0.577.0 | Iconografía SVG                                     |
| @radix-ui/react-select | 2.2.6   | Primitive accesible para el componente `FormSelect` |

### Mapas y Visualización

| Librería            | Versión | Uso                                           |
| ------------------- | ------- | --------------------------------------------- |
| React Leaflet       | 5.0.0   | Mapas interactivos (directorio de terapeutas) |
| @react-leaflet/core | 3.0.0   | Primitivos React para Leaflet                 |
| Leaflet             | 1.9.4   | Librería de mapas base                        |
| Recharts            | 3.8.1   | Gráficos de progreso (barras, áreas)          |

### Formularios y Validación

| Librería            | Versión | Uso                                                  |
| ------------------- | ------- | ---------------------------------------------------- |
| React Hook Form     | 7.72.0  | Gestión de formularios controlados                   |
| @hookform/resolvers | 5.2.2   | Adaptador Zod ↔ React Hook Form                      |
| Zod                 | 4.3.6   | Validación de esquemas (sintaxis `error:` de Zod v4) |

### HTTP y Estado Servidor

| Herramienta                     | Uso                                          |
| ------------------------------- | -------------------------------------------- |
| `apiFetch` (`lib/api-fetch.ts`) | Wrapper HTTP para llamadas al BFF upstream   |
| Server Components               | Data fetching en servidor (sin client fetch) |
| Server Actions (`"use server"`) | Mutaciones desde el servidor                 |
| `server-only` (0.0.1)           | Marca código como server-only en build time  |

### Dev Tools

| Herramienta  | Versión | Uso                                       |
| ------------ | ------- | ----------------------------------------- |
| ESLint       | 10.0.2  | Linting (flat config `eslint.config.mjs`) |
| Prettier     | 3.8.1   | Formateo de código                        |
| PostCSS      | 8.4.38  | Procesado de CSS                          |
| Autoprefixer | 10.4.19 | Prefijos CSS automáticos                  |

---

## 2. Arquitectura y Estructura de Directorios

```
TEACare.Frontend/
├── app/                           # Next.js App Router
│   ├── (auth)/                    # Rutas públicas — login/register
│   │   ├── login/
│   │   └── register/
│   ├── (protected)/               # Rutas autenticadas
│   │   ├── layout.tsx             # Aplica requireAuth()
│   │   ├── access-denied/
│   │   ├── activities/            # Vista bifurcada por rol
│   │   │   ├── _shared/           # Componentes comunes carer/therapist
│   │   │   └── _views/
│   │   │       ├── carer/
│   │   │       └── therapist/
│   │   ├── admin/
│   │   │   ├── activities/
│   │   │   ├── categories/
│   │   │   ├── roles/
│   │   │   └── users/
│   │   ├── carers/                # Directorio de carers (solo therapist)
│   │   ├── dashboard/
│   │   ├── sos/                   # Soporte en crisis (solo carer)
│   │   └── therapists/            # Directorio de terapeutas (solo carer)
│   ├── api/v1/                    # Rutas BFF proxy al backend .NET
│   ├── components/
│   ├── layout.tsx                 # Root layout — monta <Toaster />
│   ├── page.tsx                   # Landing page
│   └── globals.css                # Solo directivas Tailwind
├── auth/                          # Utilidades de autenticación client-side
│   ├── types.ts                   # ApiRole, AuthUser, NavLink, NavLinkIcon
│   ├── utils.ts                   # getSidebarLinks(), isActive()
│   └── backend-errors.ts
├── certificates/                  # Certificados HTTPS locales (gitignored)
├── components/
│   └── ui/                        # Componentes reutilizables (ver Sección 4)
├── docs/
│   ├── FRONTEND_GUIDE.md
│   ├── ROUTES.md
│   ├── setup.md
│   └── update-bulk-therapist-assign-activities.md
├── hooks/
│   ├── use-form.ts
│   ├── use-media-query.ts
│   └── use-toast.ts               # toast() + useToast()
├── lib/
│   ├── api-fetch.ts               # apiFetch wrapper
│   ├── api-helpers.ts
│   └── toast-adapters.ts
├── public/
│   ├── pictures/
│   └── sounds/                    # Audio para ejercicios SOS
├── schema/
│   └── auth.ts                    # Schemas Zod login/register
├── server/
│   ├── auth/
│   │   ├── session.ts             # getSession, requireAuth, requireRole
│   │   └── bff-session.ts
│   └── bff/                       # Config y cliente HTTP upstream
├── types/
│   └── api.ts                     # Tipos de dominio globales
├── .env.local.example
├── eslint.config.mjs
├── next.config.mjs
├── package.json
├── server.ts                      # Servidor HTTPS custom para npm start local
├── tailwind.config.mjs
└── tsconfig.json
```

### Convenciones de nomenclatura

| Elemento           | Convención                           | Ejemplo                               |
| ------------------ | ------------------------------------ | ------------------------------------- |
| Componentes        | PascalCase                           | `ActivityCard.tsx`                    |
| Páginas (Next.js)  | `page.tsx` (fijado por el framework) | `app/(protected)/activities/page.tsx` |
| Hooks              | camelCase + prefijo `use`            | `useActivitiesFilter.ts`              |
| Tipos / Interfaces | PascalCase, sin prefijo `I`          | `CarerActivitiesView`                 |
| Server Actions     | camelCase + sufijo `Action`          | `assignActivityAction`                |
| Datos (GET)        | `data.ts` por feature                | `activities/data.ts`                  |
| Mutaciones         | `actions.ts` por feature             | `activities/actions.ts`               |

### Patrones arquitectónicos

- **Feature co-location**: cada ruta agrupa su `data.ts`, `actions.ts`, `types/`, `components/` y `hooks/`.
- **Server Components por defecto**: añadir `"use client"` solo cuando se necesiten hooks, estado o APIs de browser.
- **BFF layer**: las llamadas HTTP van siempre via `apiFetch` desde `data.ts`/`actions.ts`, nunca desde componentes directamente.
- **Type-safe API**: los tipos en `types/api.ts` reflejan exactamente los contratos del backend .NET.
- **Role-based rendering**: `app/(protected)/activities/page.tsx` bifurca el componente según `session.role`.

---

## 3. Sistema de Diseño

### 3.1 Variables CSS

```css
:root {
  /* Fondos */
  --bg-app: #f3f5f7; /* fondo de <main> */
  --bg-white: #ffffff;
  --bg-slate-50: #f8fafc;

  /* Bordes */
  --border: #e2e8f0;

  /* Texto */
  --text-primary: #0f172a;
  --text-secondary: #475569;
  --text-muted: #94a3b8;

  /* Botón primario */
  --btn-primary-bg: #0f172a;
  --btn-primary-fg: #ffffff;

  /* Badges de estado semánticos */
  --badge-green-bg: #dcfce7;
  --badge-green-fg: #15803d; /* completado */
  --badge-amber-bg: #fef9c3;
  --badge-amber-fg: #a16207; /* con ayuda */
  --badge-red-bg: #fee2e2;
  --badge-red-fg: #b91c1c; /* no completado */
  --badge-slate-bg: #f1f5f9;
  --badge-slate-fg: #475569; /* sin registro */

  /* Categorías (iconos pasteles) */
  --icon-teal-bg: #ccfbf1;
  --icon-teal-fg: #0d9488; /* higiene */
  --icon-blue-bg: #dbeafe;
  --icon-blue-fg: #2563eb; /* vestirse */
  --icon-orange-bg: #ffedd5;
  --icon-orange-fg: #ea580c; /* alimentación */
  --icon-purple-bg: #ede9fe;
  --icon-purple-fg: #7c3aed; /* movilidad */
  --icon-pink-bg: #fce7f3;
  --icon-pink-fg: #db2777; /* comunicación */

  /* Sombras */
  --shadow-sm: 0 1px 3px rgba(15, 23, 42, 0.08), 0 1px 2px rgba(15, 23, 42, 0.04);
  --shadow-md: 0 4px 16px rgba(15, 23, 42, 0.1);
  --shadow-xl: 0 12px 40px rgba(15, 23, 42, 0.14);
}

.dark {
  --bg-app: #0f172a;
  --bg-white: #1e293b;
  --border: #334155;
  --text-primary: #f1f5f9;
}
```

### 3.2 Tipografía

**Font family:** `'Inter', system-ui, sans-serif`

| Rol tipográfico         | Clases Tailwind                                    |
| ----------------------- | -------------------------------------------------- |
| Título de página        | `text-2xl font-bold tracking-tight text-slate-900` |
| Subtítulo / descripción | `text-sm text-slate-500`                           |
| Header de sección       | `text-lg font-bold tracking-tight text-slate-900`  |
| `<th>` tabla            | `text-sm font-medium text-slate-500`               |
| `<td>` tabla            | `text-sm text-slate-700`                           |
| Texto auxiliar / muted  | `text-sm text-slate-400`                           |
| Badges                  | `text-[11px] font-medium`                          |
| Números de estadística  | `text-2xl font-bold text-slate-900`                |

### 3.3 Espaciado y border-radius

| Elemento               | Border-radius                                  | Altura / Padding   |
| ---------------------- | ---------------------------------------------- | ------------------ |
| Cards y wrappers tabla | `rounded-xl` / `rounded-2xl`                   | `p-4` / `p-5`      |
| Botones                | `rounded-md`                                   | `px-4 py-2`        |
| Inputs / SearchBar     | `rounded-xl` (mobile) · `rounded-md` (desktop) | `h-12` / `md:h-11` |
| Badges                 | `rounded-full`                                 | `px-2 py-0.5`      |
| Drawers mobile         | `rounded-t-[1.75rem]`                          | —                  |
| Dropdown select        | `rounded-xl`                                   | interior `p-1`     |

### 3.4 Colores de categoría de actividad

| Categoría        | bg Tailwind     | text Tailwind     |
| ---------------- | --------------- | ----------------- |
| Higiene personal | `bg-teal-100`   | `text-teal-700`   |
| Vestirse         | `bg-blue-100`   | `text-blue-700`   |
| Alimentación     | `bg-orange-100` | `text-orange-700` |
| Movilidad        | `bg-purple-100` | `text-purple-700` |
| Comunicación     | `bg-pink-100`   | `text-pink-700`   |

---

## 4. Componentes Reutilizables (`components/ui/`)

### 4.1 Button / ButtonLink

Polimórfico — puede renderizar como `<button>`, cualquier elemento HTML o un `<Link>` de Next.js.

```tsx
import { Button, ButtonLink, cn } from '@/components/ui/button'

<Button variant="primary" onClick={handleSave}>Guardar</Button>
<Button variant="ghost" onClick={handleCancel}>Cancelar</Button>
<Button variant="pill">Categoría</Button>

// Como enlace de navegación (Next.js Link)
<ButtonLink href="/activities" variant="primary">Ver actividades</ButtonLink>

// Polimórfico (elemento custom)
<Button as="a" href="https://..." target="_blank" variant="ghost">Enlace externo</Button>
```

| Prop        | Tipo                             | Default     | Descripción              |
| ----------- | -------------------------------- | ----------- | ------------------------ |
| `variant`   | `'primary' \| 'ghost' \| 'pill'` | `'primary'` | Estilo visual            |
| `as`        | `ElementType`                    | `'button'`  | Elemento HTML subyacente |
| `className` | `string`                         | —           | Clases adicionales       |

`cn()` también se exporta desde este módulo para composición condicional de clases:

```tsx
import { cn } from '@/components/ui/button'
cn('base', condition && 'extra', className)
```

---

### 4.2 Badge

Etiqueta inline para estados, categorías o metadatos.

```tsx
import { Badge } from '@/components/ui/badge'

<Badge>Activo</Badge>
<Badge variant="secondary">Pendiente</Badge>
<Badge variant="outline">Admin</Badge>

// Badges semánticos de estado de actividad (sobreescribir con className):
<Badge className="bg-green-100 text-green-700">Completado</Badge>
<Badge className="bg-amber-100 text-amber-700">Con ayuda</Badge>
<Badge className="bg-red-100 text-red-700">No completado</Badge>
<Badge className="bg-slate-100 text-slate-500">Sin registro</Badge>
```

| Variant     | Aspecto                                           |
| ----------- | ------------------------------------------------- |
| `default`   | `bg-slate-900 text-white`                         |
| `secondary` | `bg-slate-100 text-slate-700`                     |
| `outline`   | `border border-slate-200 bg-white text-slate-700` |

---

### 4.3 Input

Input nativo con estilos del sistema de diseño. Compatible con `react-hook-form` via `ref`.

```tsx
import { Input } from '@/components/ui/input'

<Input placeholder="Nombre" {...register('name')} />
<Input type="email" placeholder="correo@ejemplo.com" />
<Input type="password" aria-label="Contraseña" />
```

Usa internamente `formFieldControlClass` (ver §4.17). Acepta todos los props de `<input>`.

---

### 4.4 FormSelect

Select accesible basado en Radix UI. Exporta 5 sub-componentes compositables.

```tsx
import {
  FormSelect,
  FormSelectTrigger,
  FormSelectValue,
  FormSelectContent,
  FormSelectItem,
} from '@/components/ui/select'

;<FormSelect value={value} onValueChange={setValue}>
  <FormSelectTrigger aria-invalid={!!error}>
    <FormSelectValue placeholder="Selecciona un rol" />
  </FormSelectTrigger>
  <FormSelectContent>
    <FormSelectItem value="carer">Cuidador</FormSelectItem>
    <FormSelectItem value="therapist">Terapeuta</FormSelectItem>
    <FormSelectItem value="admin">Admin</FormSelectItem>
  </FormSelectContent>
</FormSelect>
```

`FormSelectTrigger` acepta `aria-invalid` para mostrar el anillo de error rojo automáticamente.

---

### 4.5 DialogForm

Modal centrado para formularios. Se renderiza en un portal sobre `document.body`. Cierra con Escape y click en backdrop.

```tsx
import { DialogForm } from '@/components/ui/dialog-form'

;<DialogForm
  open={isOpen}
  onClose={() => setIsOpen(false)}
  title="Crear usuario"
  description="Rellena los datos del nuevo usuario."
  variant="create"
>
  {/* contenido del formulario */}
</DialogForm>
```

| Prop          | Tipo                             | Default | Descripción                          |
| ------------- | -------------------------------- | ------- | ------------------------------------ |
| `open`        | `boolean`                        | —       | Controla visibilidad                 |
| `onClose`     | `() => void`                     | —       | Callback de cierre                   |
| `title`       | `string`                         | —       | Título del header                    |
| `description` | `string`                         | —       | Subtítulo opcional                   |
| `variant`     | `'create' \| 'edit' \| 'delete'` | —       | `'delete'` oculta el header estándar |

Solo visible en `md:` y superior. En mobile usar `DrawerForm`.

---

### 4.6 DrawerForm

Bottom sheet desde el borde inferior, solo visible en mobile (`md:hidden`). Admite drag-to-close (umbral: 100px). Misma API que `DialogForm`.

```tsx
import { DrawerForm } from '@/components/ui/drawer-form'

;<DrawerForm
  open={isOpen}
  onClose={() => setIsOpen(false)}
  title="Registrar actividad"
  variant="create"
>
  {/* contenido del formulario */}
</DrawerForm>
```

**Patrón estándar** — renderizar ambos en paralelo para cubrir todos los breakpoints:

```tsx
<>
  <DrawerForm open={open} onClose={close} title={title}>
    {form}
  </DrawerForm>
  <DialogForm open={open} onClose={close} title={title}>
    {form}
  </DialogForm>
</>
```

---

### 4.7 SearchBar

Input de búsqueda con icono izquierdo prefijado (por defecto `Search`).

```tsx
import { SearchBar } from '@/components/ui/search-bar'

;<SearchBar
  searchQuery={query}
  onSearchChange={setQuery}
  placeholder="Buscar actividad o terapeuta..."
/>

// Con icono personalizado
import { Filter } from 'lucide-react'
;<SearchBar searchQuery={q} onSearchChange={setQ} icon={Filter} />
```

| Prop             | Tipo                  | Default  | Descripción           |
| ---------------- | --------------------- | -------- | --------------------- |
| `searchQuery`    | `string`              | —        | Valor controlado      |
| `onSearchChange` | `(v: string) => void` | —        | Handler de cambio     |
| `placeholder`    | `string`              | —        | Placeholder del input |
| `icon`           | `LucideIcon`          | `Search` | Icono izquierdo       |

Aplicar debounce de 300ms en el consumer para evitar renders excesivos.

---

### 4.8 Table

Tabla genérica con tipado. Requiere que `TData` tenga campo `id: string`.

```tsx
import { Table } from '@/components/ui/table'
import type { ColumnDef } from '@/components/ui/table'

type User = { id: string; name: string; role: string }

const columns: ColumnDef<User>[] = [
  {
    key: 'name',
    header: 'Nombre',
    headerShort: 'Nom.',   // versión abreviada para pantallas < lg
    width: '60%',
    render: (row) => row.name,
  },
  {
    key: 'role',
    header: 'Rol',
    render: (row) => <Badge variant="secondary">{row.role}</Badge>,
  },
]

<Table
  data={users}
  columns={columns}
  actions={(row) => (
    <>
      <EditButton onClick={() => handleEdit(row)} />
      <DeleteButton onClick={() => handleDelete(row)} />
    </>
  )}
  emptyMessage="No hay usuarios registrados"
/>
```

| Prop                 | Tipo                 | Default          | Descripción                    |
| -------------------- | -------------------- | ---------------- | ------------------------------ |
| `data`               | `TData[]`            | —                | Filas                          |
| `columns`            | `ColumnDef<TData>[]` | —                | Definición de columnas         |
| `actions`            | `(row) => ReactNode` | —                | Columna de acciones (opcional) |
| `actionsColumnWidth` | `string`             | `'17%'`          | Ancho de la columna acciones   |
| `emptyMessage`       | `string`             | `'No hay datos'` | Texto en lista vacía           |

`ColumnDef.headerShort` muestra el texto abreviado en pantallas `< lg` y el completo en `lg:`.

---

### 4.9 Card

Composable de card para vistas en grid. Sub-componentes: `CardHeader`, `CardBody`, `CardField`, `CardFooter`.

```tsx
import { Card, CardHeader, CardBody, CardField, CardFooter } from '@/components/ui/card'
import { Mail, Phone } from 'lucide-react'

;<Card>
  <CardHeader
    title="María García"
    actions={
      <>
        <EditButton onClick={handleEdit} />
        <DeleteButton onClick={handleDelete} />
      </>
    }
  />
  <CardBody>
    <CardField icon={Mail} label="Email" value="maria@email.com" />
    <CardField icon={Phone} label="Teléfono" value={phone ?? '—'} />
    <CardField label="Rol" value={<Badge variant="secondary">Terapeuta</Badge>} />
  </CardBody>
  <CardFooter>
    <Button variant="ghost" onClick={handleView}>
      Ver detalle
    </Button>
  </CardFooter>
</Card>
```

`CardField.value` acepta `ReactNode`, por lo que puede incluir badges, links u otros componentes.

---

### 4.10 EmptyState

Pantalla vacía para listas sin resultados.

```tsx
import { EmptyState } from '@/components/ui/empty-state'
import { Activity } from 'lucide-react'

;<EmptyState
  title="No hay actividades"
  description="Cuando el terapeuta asigne actividades aparecerán aquí."
  icon={<Activity className="h-10 w-10 text-slate-300" />}
  primaryAction={<Button onClick={handleCreate}>Crear actividad</Button>}
  secondaryAction={
    <Button variant="ghost" onClick={handleRefresh}>
      Recargar
    </Button>
  }
/>
```

---

### 4.11 Pagination

Navegación entre páginas con botones Anterior / Siguiente.

```tsx
import { Pagination } from '@/components/ui/pagination'

;<Pagination
  page={currentPage}
  totalPages={Math.ceil(total / pageSize)}
  onChange={setCurrentPage}
  disabled={isLoading}
/>
```

---

### 4.12 CreateButton / EditButton / DeleteButton

Botones de acción estándar con iconos Lucide y `aria-label` accesible.

```tsx
import { CreateButton } from '@/components/ui/create-button'
import { EditButton }   from '@/components/ui/edit-button'
import { DeleteButton } from '@/components/ui/delete-button'

// CreateButton: botón primario en desktop + FAB flotante en mobile
<CreateButton
  label="Crear usuario"
  onClick={() => setOpen(true)}
  hidden={someCondition}   // oculta el FAB con opacity-0 sin desmontar
/>

// EditButton y DeleteButton — tamaños 'sm' | 'md'
<EditButton   onClick={() => handleEdit(row)}   ariaLabel="Editar usuario"   size="md" />
<DeleteButton onClick={() => handleDelete(row)} ariaLabel="Eliminar usuario" size="md" />
```

`CreateButton` renderiza dos elementos: un `Button variant="primary"` visible en `md:` y un FAB `fixed bottom-right` visible solo en mobile. Cuando `hidden=true`, el FAB se oculta con `opacity-0 scale-90 pointer-events-none` sin desmontarse.

---

### 4.13 ToggleSwitch

Switch accesible con `role="switch"` y `aria-checked`.

```tsx
import { ToggleSwitch } from '@/components/ui/toggle-switch'

;<ToggleSwitch
  label="Activo"
  checked={isActive}
  onChange={setIsActive}
  disabled={isPending}
/>
```

---

### 4.14 Skeleton

Placeholder de carga animado con `animate-pulse`.

```tsx
import { Skeleton } from '@/components/ui/skeleton'

// En loading.tsx
<Skeleton className="h-10 w-full rounded-xl" />
<Skeleton className="h-64 w-full mt-4 rounded-xl" />
```

---

### 4.15 Toaster + useToast / toast

Sistema de notificaciones propio sin dependencias externas. El `<Toaster />` está montado en `app/layout.tsx`.

**Desde client components:**

```tsx
import { toast } from '@/hooks/use-toast'

toast({ title: 'Usuario creado', variant: 'success' })
toast({
  title: 'Error al guardar',
  description: 'Reinténtalo más tarde',
  variant: 'error',
})
toast({ title: 'Aviso', variant: 'warning', duration: 6000 })

// Con stat chips (para operaciones bulk):
toast({
  title: '3 actividades asignadas',
  variant: 'success',
  statsData: [
    { value: 3, label: 'creadas', color: 'green' },
    { value: 1, label: 'ya existían', color: 'amber' },
    { value: 0, label: 'con error', color: 'neutral' },
  ],
})

// Con acción interactiva:
toast({
  title: 'Cambios guardados',
  variant: 'success',
  action: { label: 'Deshacer', onClick: handleUndo },
})
```

**Desde Server Actions** — usar los adapters de `lib/toast-adapters.ts` que devuelven el payload serializable.

| Variante  | Icono           | Color acento |
| --------- | --------------- | ------------ |
| `success` | `CheckCircle2`  | Verde        |
| `error`   | `XCircle`       | Rojo         |
| `info`    | `Info`          | Azul         |
| `warning` | `AlertTriangle` | Ámbar        |

`duration` por defecto: `4000ms`. Cierre automático con barra de progreso animada.

---

### 4.16 SidebarContainer

Layout wrapper que encapsula sidebar desktop (250px fija) + header mobile con drawer. Filtra los links de navegación según el rol.

```tsx
// app/(protected)/layout.tsx
import { SidebarContainer } from '@/components/ui/sidebar-container'
import { requireAuth } from '@/server/auth/session'

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await requireAuth()
  return <SidebarContainer role={session.role}>{children}</SidebarContainer>
}
```

- **Desktop**: grid `[250px_1fr]`, sidebar sticky, `<main>` con `bg-[#f3f5f7]`
- **Mobile**: header sticky con botón hamburger + drawer full-screen con overlay

Los links de navegación se generan en `auth/utils.ts → getSidebarLinks(role)`.

---

### 4.17 form-field-classes

Tokens CSS compartidos por `Input` y `FormSelect` para garantizar apariencia visual consistente en formularios.

```tsx
import {
  formFieldControlClass,
  formLabelClass,
  formErrorClass,
} from '@/components/ui/form-field-classes'

// En componentes de formulario custom:
<label className={formLabelClass}>Nombre</label>
<input className={formFieldControlClass} />
<p className={formErrorClass}>{error.message}</p>

// Con cn() para variantes:
import { cn } from '@/components/ui/button'
<input className={cn(formFieldControlClass, hasError && 'ring-2 ring-red-500')} />
```

| Token                   | Clases aplicadas                                                                                                                                                                                                                                                     |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `formFieldControlClass` | `h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-400 md:h-11 md:rounded-md disabled:bg-slate-50 disabled:text-slate-500 disabled:cursor-not-allowed` |
| `formLabelClass`        | `mb-1.5 block text-xs font-medium text-slate-600`                                                                                                                                                                                                                    |
| `formErrorClass`        | `mt-1 text-xs font-medium text-red-600`                                                                                                                                                                                                                              |

---

## 5. Responsive Design

### Breakpoints

| Breakpoint | Prefijo   | Ancho  | Uso en TEA Care                                        |
| ---------- | --------- | ------ | ------------------------------------------------------ |
| Mobile     | (default) | 0px    | Cards en grid, `DrawerForm`, header con hamburger, FAB |
| Medium     | `md:`     | 768px  | Sidebar fija, `DialogForm`, tabla, layout 2 columnas   |
| Large      | `lg:`     | 1024px | Headers de tabla completos (`headerShort` → `header`)  |

### Componentes por breakpoint

| Componente  | Mobile                             | Desktop (`md:`)               |
| ----------- | ---------------------------------- | ----------------------------- |
| Navegación  | Header sticky + drawer full-screen | Sidebar fija 250px            |
| Lista       | Grid de `Card`                     | `Table`                       |
| Formularios | `DrawerForm` (bottom sheet)        | `DialogForm` (modal centrado) |
| Botón crear | FAB flotante `fixed bottom-right`  | Botón primario en toolbar     |

---

## 6. Iconografía (Lucide React)

| Icono | Nombre Lucide                | Uso principal               |
| ----- | ---------------------------- | --------------------------- |
| ☰    | `Menu`                       | Hamburger mobile            |
| ✕     | `X`                          | Cerrar panels / modales     |
| 🔍    | `Search`                     | SearchBar                   |
| ➕    | `Plus`                       | Crear / FAB                 |
| 🗑    | `Trash2`                     | `DeleteButton`              |
| ✏️    | `Pencil`                     | `EditButton`                |
| ✓     | `Check`                      | Item seleccionado en Select |
| ∨     | `ChevronDown`                | Trigger de Select           |
| ‹ / › | `ChevronLeft / ChevronRight` | Paginación                  |
| 🏠    | `LayoutDashboard`            | Nav Dashboard               |
| ⚡    | `Activity`                   | Nav Actividades             |
| 👥    | `Users`                      | Nav Admin / Carers          |
| 📁    | `FolderTree`                 | Nav Categorías              |
| 🛡    | `Shield`                     | Nav Roles                   |
| 📄    | `FileText`                   | Nav documentos              |
| ⚠️    | `AlertCircle`                | Nav advertencias            |
| 🤝    | `HeartHandshake`             | Nav relaciones / SOS        |
| ✅    | `CheckCircle2`               | Toast success               |
| ❌    | `XCircle`                    | Toast error                 |
| ℹ️    | `Info`                       | Toast info                  |
| ⚠️    | `AlertTriangle`              | Toast warning               |

**Tamaños estándar:** `h-4 w-4` (inline / botones) · `size-[18px]` (nav sidebar) · `h-5 w-5` (cards / stats) · `h-6 w-6` (headers de sección)

---

## 7. Gestión de Estado

TEA Care no usa un store global de cliente (sin Zustand, Redux ni Pinia). El estado sigue el patrón de Next.js App Router:

### Flujo de datos

```
RSC (Server Component)
  └─ data.ts → apiFetch() → Backend API
       ↓
   props al componente cliente
       ↓
   useState / custom hook → UI local (filtros, modales, etc.)
       ↓
   Server Action (actions.ts) → apiFetch() → Backend API
       ↓
   revalidatePath() / router.refresh() → re-render RSC
```

### Estado de filtros

Los filtros (búsqueda, categoría, estado, favoritos) viven como estado local en el componente cliente o en un custom hook (e.g. `useActivitiesFilter`). No se persisten en URL salvo que se implemente explícitamente.

### Notificaciones

Las Server Actions usan los adapters de `lib/toast-adapters.ts` para devolver payloads de toast serializables. En client components, llamar a `toast()` de `@/hooks/use-toast` directamente.

---

## 8. Tipos y Contratos de API

### Tipo principal: `CarerActivitiesView`

```typescript
// types/api.ts
export type ActivityStatus = 'completed' | 'with_help' | 'not_completed'

export type CarerActivitiesView = {
  userActivityId: string
  activityId: string
  carerId: string
  therapistId: string
  therapistFullName: string
  therapistEmail: string
  specialtyName: string | null
  categoryId: number
  categoryName: string
  categoryImageUrl: string | null // null → usar icono Lucide como fallback
  title: string
  objective: string | null
  fullDescription: string | null
  steps: string | null
  materials: string | null
  estimatedMinutes: number | null
  currentStatus: ActivityStatus | null
  lastLogDate: string | null // ISO 8601
  lastNotes: string | null
  totalLogs: number
  completedCount: number
  withHelpCount: number
  notCompletedCount: number
  progressPercentage: number // 0–100
  isFavorite: boolean
  assignedAt: string // ISO 8601
  activityCreatedAt: string
  activityUpdatedAt: string | null
  childId: string | null
  childFullName: string | null
  createdByRole: 'therapist' | 'carer' | 'admin' | null
}
```

### Wrapper HTTP

```typescript
// Siempre usar apiFetch — nunca fetch directo
import { apiFetch } from '@/lib/api-fetch'

// En data.ts (lectura):
const activities = await apiFetch<CarerActivitiesView[]>(`/carers/${id}/activities`)

// En actions.ts (mutación):
await apiFetch(`/user-activities/${id}/logs`, {
  method: 'POST',
  body: JSON.stringify({ status, notes, date }),
})
```

> Las rutas a `apiFetch` **no llevan** el prefijo `/api/v1`.

### Respuesta genérica del backend

```typescript
export type ApiResponse<T> = {
  success: boolean
  data: T | null
  message: string
  errors: string[]
}
```

---

## 9. Permisos por Rol

```typescript
// auth/types.ts
export type ApiRole = 'therapist' | 'carer' | 'admin'
```

| Acción                       | carer | therapist   | admin |
| ---------------------------- | ----- | ----------- | ----- |
| Ver actividades propias      | ✅    | ✅          | ✅    |
| Crear actividad              | ❌    | ✅          | ✅    |
| Editar actividad             | ❌    | ✅ (propia) | ✅    |
| Eliminar actividad           | ❌    | ✅ (propia) | ✅    |
| Registrar log de progreso    | ✅    | ❌          | —     |
| Marcar favorito              | ✅    | ❌          | —     |
| Ver directorio de terapeutas | ✅    | ❌          | —     |
| Ver directorio de carers     | ❌    | ✅          | —     |
| Acceso a panel admin         | ❌    | ❌          | ✅    |

**Guards en server components:**

```typescript
import { requireAuth, requireRole } from '@/server/auth/session'

// Solo autenticado (cualquier rol):
const session = await requireAuth()

// Solo admin:
const session = await requireRole(['admin'])

// Múltiples roles:
const session = await requireRole(['carer', 'therapist'])
```

Redirige a `/login` si no hay sesión y a `/access-denied` si el rol no tiene acceso.

---

## 10. Utilidades Comunes

```typescript
// Formatear fecha en español
const formatDate = (iso: string | null): string => {
  if (!iso) return '—'
  return new Intl.DateTimeFormat('es-ES', {
    day: 'numeric',
    month: 'short',
  }).format(new Date(iso)) // → "27 abr"
}

// Color de barra de progreso según estado
const progressBarColor: Record<ActivityStatus | 'none', string> = {
  completed: 'bg-green-500',
  with_help: 'bg-amber-400',
  not_completed: 'bg-red-400',
  none: 'bg-slate-300',
}

// Iniciales de avatar
const getInitials = (name: string) =>
  name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
```

---

## 11. Convenciones de Desarrollo

### Patrón `data.ts` / `actions.ts`

```typescript
// data.ts — solo lectura, async, siempre tipada
import { apiFetch } from '@/lib/api-fetch'
import type { CarerActivitiesView } from '@/types/api'

export async function getCarerActivities(carerId: string) {
  return apiFetch<CarerActivitiesView[]>(`/carers/${carerId}/activities`)
}
```

```typescript
// actions.ts — SOLO export async function, nunca re-exports
'use server'
import { apiFetch } from '@/lib/api-fetch'
import { revalidatePath } from 'next/cache'

export async function toggleFavoriteAction(userActivityId: string) {
  await apiFetch(`/user-activities/${userActivityId}/favorite`, { method: 'PATCH' })
  revalidatePath('/activities')
}
```

### Server vs Client Components

- **Server por defecto**: todos los archivos en `app/` son Server Components salvo que indiquen `"use client"`.
- **Añadir `"use client"`** solo cuando se usen: hooks (`useState`, `useEffect`, etc.), event listeners o APIs de browser.
- **Leaf-level**: los Client Components deben ser lo más profundos posible en el árbol para minimizar el bundle del cliente.

### Tailwind

- `app/globals.css` solo lleva las directivas `@tailwind base/components/utilities`.
- Usar clases utilitarias en JSX, no CSS custom.
- Usar `cn()` de `@/components/ui/button` para composición condicional de clases.

---

## 12. Añadir una Nueva Feature

1. Crear carpeta `app/(protected)/<feature>/` con `page.tsx`.
2. Añadir `data.ts`, `actions.ts` y `types/` tipados.
3. Añadir `components/` y `hooks/` si la feature los necesita.
4. Aplicar el guard necesario (`requireAuth` o `requireRole`) en el `page.tsx` o en un `layout.tsx` del grupo.
5. Si requiere enlace en la navegación: añadir el link en `auth/utils.ts → getSidebarLinks()`.
6. Actualizar `docs/ROUTES.md` con la nueva ruta.

---

## 13. Accesibilidad

- Usar elementos semánticos: `<nav>`, `<main>`, `<section>`, `<article>`, `<header>`
- `aria-label` en todos los botones icon-only (`DeleteButton`, `EditButton`, `CreateButton`)
- `DialogForm` y `DrawerForm` tienen `role="dialog"` y `aria-modal="true"` integrados
- Ambos cierran con tecla Escape automáticamente
- `ToggleSwitch` usa `role="switch"` y `aria-checked`
- `Pagination` tiene `<nav aria-label="Paginación">`
- `categoryImageUrl: null` → renderizar icono Lucide como fallback (nunca `<img>` rota)
- Contraste de colores de estado: mínimo WCAG AA

---

## 14. Performance

- Code splitting automático por ruta (Next.js App Router)
- Debounce de 300ms recomendado en `SearchBar`
- `prefers-reduced-motion` respetado en las animaciones de `DrawerForm`
- Recharts: destruir instancias de gráficos al desmontar el componente
- Virtualización de listas si superan ~100 items

---

## 15. Scripts Disponibles

```bash
npm run dev           # Servidor de desarrollo con HTTPS (puerto 3000)
npm run build         # Build de producción
npm run start         # Servidor HTTPS custom para builds locales (server.ts)
npm run lint          # ESLint — falla con cualquier warning (--max-warnings=0)
npm run lint:fix      # ESLint con auto-fix
npm run format        # Prettier — escribe cambios
npm run format:check  # Prettier — solo comprueba (útil en CI)
```

---

## 16. ESLint & Prettier

- Configuración en `eslint.config.mjs` (flat config, ESLint v10+)
- `next lint` eliminado en Next.js 16 — usar `eslint .` directamente
- No crear `.eslintignore`; los patrones de ignore van dentro de `eslint.config.mjs`
- Configuración Prettier en `.prettierrc`
- `.vscode/settings.json` activa format-on-save y ESLint auto-fix en save

**Reglas de equipo:**

- Ejecutar `npm run lint` antes de cada push
- Nunca deshabilitar reglas ESLint sin consenso del equipo
- No reformatear código manualmente — dejar a Prettier

---

## 17. Checklist de PR Frontend

- [ ] Convenciones de nomenclatura respetadas
- [ ] Colores y espaciados del sistema de diseño (sin valores hardcoded)
- [ ] Revisado en mobile y desktop
- [ ] `aria-label` en todos los elementos interactivos sin texto visible
- [ ] Sin `console.log` en código final
- [ ] Sin `any` injustificado en TypeScript
- [ ] `docs/ROUTES.md` actualizado si se añadió o modificó alguna ruta
- [ ] `npm run lint` y `npm run format:check` pasan sin errores

---

_Última actualización: ver git log — docs/FRONTEND_GUIDE.md_
