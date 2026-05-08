# Autenticación y BFF (Backend for Frontend) en Tea Care

Este documento describe la arquitectura de autenticación del frontend Next.js cuando actúa como **BFF** frente al backend ASP.NET Core: sesión, cookies, CSRF, protección de rutas en servidor y flujo hacia endpoints `/auth/*` y `/user/*`.

---

## 1. Objetivos del diseño

| Objetivo                                                                 | Cómo se cumple                                                                                                                                                                                       |
| ------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| El navegador **no** llama directamente al API .NET para flujos sensibles | Login, registro, logout y datos protegidos pasan por **Server Actions** o **Server Components** que ejecutan `fetch` en Node.                                                                        |
| Cookies de sesión en el **origen del front** (Next)                      | El API devuelve `Set-Cookie`; Next **replica** esas cookies en su propio dominio (`forwardSetCookiesFromResponse`), usando `getSetCookie()` cuando hay varias cabeceras.                             |
| Sin JWT en `localStorage` / cliente                                      | El token puede ir en cookie **HttpOnly** en el dominio de Next; el cliente no lee el JWT. El campo `token` del JSON de login/register **no** se usa para construir la sesión BFF en cliente.         |
| SSR y layouts **server-side**                                            | `getSession()` / `requireAuth()` / `requireRole()` leen la cookie firmada en servidor; listados admin p. ej. `await getUsers()` en RSC.                                                              |
| CSRF compatible con ASP.NET                                              | En `POST`/`PUT`/`PATCH`/`DELETE` vía `apiFetch`, si existe cookie `XSRF-TOKEN`, se envía cabecera `X-XSRF-TOKEN`. Tras login/register se hace `GET /auth/csrf-token` para fijar el par cookie/token. |
| Antiforgery coherente tras re-login                                      | Antes de cada `POST` login o register se llama `clearStaleAntiforgeryBeforeAuth()` para borrar CSRF/antiforgery antiguos y evitar pares desincronizados (p. ej. logout → login rápido).              |

---

## 2. Vista general: patrón BFF

El **navegador** solo habla con **Next.js**. Next, desde RSC, Server Actions o Route Handlers, llama al **API .NET** con `fetch`, reenviando en la cabecera `Cookie` el jar guardado **para el dominio del front**.

```mermaid
flowchart LR
  subgraph Browser["Navegador"]
    U[Usuario]
  end

  subgraph Next["Next.js (BFF)"]
    RSC[Server Components]
    SA[Server Actions]
    API_LAYER["server/bff/api-client<br/>y fetch puntual en auth"]
  end

  subgraph DotNet["API ASP.NET Core"]
    AUTH["/auth/login, register, logout, csrf-token"]
    DATA["/user/getUsers, createUser, …"]
  end

  U <-->|"HTTPS + cookies del front"| RSC
  U <-->|"formularios / navegación"| SA
  RSC --> API_LAYER
  SA --> API_LAYER
  API_LAYER -->|"Cookie + X-XSRF-TOKEN en mutaciones"| AUTH
  API_LAYER -->|"Cookie + X-XSRF-TOKEN en mutaciones"| DATA
```

**Idea clave:** las cookies que el API emite para su host se **vuelven a escribir** en el jar de Next (`cookies().set` / `delete`), de modo que el navegador las asocia al **mismo origen que la app** (tu dominio Next/Vercel).

---

## 3. Dos capas de cookies en el dominio del front

Conviven (1) cookies **procedentes del API** reenviadas (JWT, antiforgery, `XSRF-TOKEN`, etc.) y (2) la cookie **propia del BFF** `tea_bff_session` para claims de UI y control de acceso en servidor.

```mermaid
flowchart TB
  subgraph Cookies["Cookies en el origen Next (navegador)"]
    A["Cookies API reenviadas<br/>access_token (nombre configurable), .AspNetCore.*, XSRF-TOKEN"]
    B["tea_bff_session<br/>HttpOnly, firmada HMAC"]
  end

  A -->|"JWT / antiforgery / CSRF"| API_CALLS["Llamadas apiFetch (y logout upstream)"]
  B -->|"id, email, userName, fullName, role"| SSR["getSession / requireAuth / requireRole"]
```

### 3.1 Reenvío de `Set-Cookie` (`server/bff/forward-set-cookie.ts`)

- Usa `headers.getSetCookie()` cuando existe para no perder **varias** cabeceras `Set-Cookie` (logout suele mandar varias para borrar tokens).
- Parsea atributos (`HttpOnly`, `Secure`, `SameSite`, `Path`, `Max-Age`, `Expires`) y replica en `cookies().set`.
- Si detecta borrado (`Max-Age=0`, valor vacío con `Expires`, etc.), usa `cookies().delete(name)`.

### 3.2 Cookie BFF `tea_bff_session` (`server/auth/bff-session.ts`)

- **HttpOnly**, **firmada** con `BFF_SESSION_SECRET` (HMAC-SHA256, comparación de firma con `timingSafeEqual`).
- Payload JSON: `v`, `sub` (id numérico del usuario), `email`, `userName`, `fullName`, `role` (`therapist` \| `carer` \| `admin`), `exp`.
- **No sustituye** la autorización del API; sirve para layouts, sidebar y redirecciones **sin** exponer JWT al cliente.
- `sameSite: 'lax'`, `secure` en producción, `maxAge` 24 h (`MAX_AGE_SEC`).

### 3.3 Nombres configurables (`server/bff/cookie-names.ts`)

- `getAccessTokenCookieName()`: por defecto `access_token`; override con `BFF_ACCESS_TOKEN_COOKIE_NAME` (alineado con `JwtSettings.AccessTokenCookieName` en .NET).
- `XSRF_TOKEN_COOKIE` = `XSRF-TOKEN`, `XSRF_REQUEST_HEADER` = `X-XSRF-TOKEN` (double-submit como en el API).

---

## 4. Login y registro (Server Actions)

Los `POST` iniciales **no** usan `apiFetch`: usan `fetch(`${getApiBase()}${BFF_API.login|register}`, …)` con JSON, porque aún no hace falta el comportamiento especial de 401/403 del cliente BFF y los endpoints suelen usar `[IgnoreAntiforgeryToken]`.

Orden común:

1. `clearStaleAntiforgeryBeforeAuth()` — borra `XSRF-TOKEN` y cookies `.AspNetCore*`, `*Antiforgery*`.
2. `POST` login o register; si error, `mapBackendError` → `ActionResult` con `globalError` / `fieldErrors`.
3. Si OK: `completeSignInAfterUpstreamAuth(authRes)`:
   - `forwardSetCookiesFromResponse(authRes)`
   - `authRes.json()` → si vienen `id` y `role`, `setSessionFromAuthResponse` (cookie firmada BFF)
   - `fetchAndForwardCsrf()`: `apiFetch(BFF_API.csrfToken, { method: 'GET', skipAuthRedirect: true })` y, si `ok`, `forwardSetCookiesFromResponse`
   - `redirect('/dashboard')`

```mermaid
sequenceDiagram
  participant C as Cliente (formulario)
  participant LA as loginAction / registerAction
  participant CLR as clearStaleAntiforgeryBeforeAuth
  participant API as POST /auth/login o /auth/register
  participant CMP as completeSignInAfterUpstreamAuth
  participant F as forwardSetCookiesFromResponse
  participant S as setSessionFromAuthResponse
  participant CSRF as GET /auth/csrf-token (apiFetch)

  C->>LA: datos formulario
  LA->>CLR: limpiar antiforgery obsoleto
  LA->>API: fetch JSON (sin apiFetch)
  alt error
    API-->>LA: 4xx + cuerpo errorCode
    LA-->>C: ActionResult failure (mapBackendError)
  else ok
    API-->>LA: Set-Cookie + JSON usuario
    LA->>CMP: authRes
    CMP->>F: replicar cookies API al jar Next
    CMP->>CMP: json + setBffSession si id y role
    CMP->>CSRF: GET csrf-token (skipAuthRedirect)
    CSRF-->>CMP: posibles Set-Cookie
    CMP->>F: forward si ok
    CMP-->>C: redirect /dashboard
  end
```

**Registro:** el cuerpo se arma en **PascalCase** (`Email`, `Password`, `UserName`, `Role`, nombres, dirección, etc.) según el contrato del endpoint .NET (`toRegisterDto` en `app/(auth)/actions.ts`).

---

## 5. Rutas `/user/*` y página admin (RSC)

Ejemplo: listado de usuarios.

```mermaid
sequenceDiagram
  participant B as Navegador
  participant L as layout (protected)
  participant P as page admin/users
  participant G as getUsers()
  participant AF as apiFetch
  participant API as GET /user/getUsers

  B->>L: GET /admin/users (Cookie: jar del front)
  L->>L: requireAuth() → lee tea_bff_session
  alt sin sesión BFF válida
    L-->>B: redirect /login
  end
  L->>P: render children
  P->>G: await getUsers()
  G->>AF: GET + Cookie + redirectOnForbidden
  AF->>API: fetch upstream
  alt 401
    API-->>AF: 401
    AF->>AF: clearAuthCookies + clearBffSession (si el contexto lo permite)
    AF-->>B: redirect /login
  else 403
    API-->>AF: 403
    AF-->>B: redirect /access-denied
  else 200
    API-->>AF: JSON usuarios
    AF-->>G: Response
    G-->>P: User[]
  else otro 4xx/5xx
    AF-->>G: !ok
    G-->>P: [] (array vacío; la UI puede mostrar lista vacía)
  end
```

- **`getUsers`** y **`getUserById`** viven en `app/(protected)/admin/users/data.ts` y usan `apiFetch` con `redirectOnForbidden: true`.
- Si la respuesta no es `ok` (y no fue redirect), `getUsers` devuelve **`[]`**; `getUserById` devuelve **`null`** — conviene no confundir con “no hay usuarios” vs error de red (mejora futura: logging o distinción de status).

---

## 6. Mutaciones admin (Server Actions)

En `app/(protected)/admin/users/actions.ts`, crear / actualizar / borrar usuarios usan **`apiFetch`** con método mutador para que se inyecte automáticamente **`X-XSRF-TOKEN`** si existe la cookie. Incluyen `redirectOnForbidden: true` donde aplica para mandar a `/access-denied` si el API responde 403.

Endpoints alineados con el API actual: `POST /user/createUser`, `PUT /user/updateUser?id={guid}`, `DELETE /user/{id}`. La comprobación de correo duplicado en formularios usa `GET /user/getUsers` en servidor (`checkCreateUserEmailAvailable`).

Tras éxito se llama a `revalidatePath('/admin/users')` para refrescar la lista.

La **autorización real** sigue siendo del API (JWT + políticas); el layout `requireRole(['admin'])` evita mostrar el panel a quien no sea admin a nivel UX.

---

## 7. Logout

```mermaid
sequenceDiagram
  participant F as Form sidebar
  participant LO as logoutAction
  participant UP as postLogoutToUpstream
  participant API as POST /auth/logout
  participant FW as forwardSetCookiesFromResponse
  participant CLR as clearAuthCookies + clearSession

  F->>LO: submit
  LO->>UP: POST (Cookie + X-XSRF-TOKEN si existe)
  UP->>API: fetch
  alt API ok
    API-->>UP: 204 + Set-Cookie (borrado tokens)
    LO->>FW: replicar borrados al jar Next
  else error de red
    LO->>LO: sigue limpieza local
  end
  LO->>CLR: borrar cookies API relacionadas + tea_bff_session
  LO-->>F: redirect /login
```

`postLogoutToUpstream` (`server/bff/logout-upstream.ts`) **no** envía `Content-Type` ni cuerpo vacío que puedan provocar 400 por model binding en .NET.

---

## 8. Protección de rutas en servidor

```mermaid
flowchart TD
  A["Ruta bajo (protected)"] --> B["layout.tsx: requireAuth()"]
  B --> C{"¿tea_bff_session válida?"}
  C -->|No| L["redirect /login"]
  C -->|Sí| D["Render + SidebarContainer role=session.role"]

  E["/admin/*"] --> F["admin/layout.tsx: requireRole(['admin'])"]
  F --> G{"¿role en lista?"}
  G -->|No| H["redirect /access-denied"]
  G -->|Sí| I["Render página admin"]

  J["/login y /register"] --> K["getSession()"]
  K -->|sesión presente| M["redirect /dashboard"]
```

| Función                | Ubicación                    | Uso                                                                             |
| ---------------------- | ---------------------------- | ------------------------------------------------------------------------------- |
| `getSession()`         | `server/auth/session.ts`     | Sesión o `null` sin redirigir (páginas de login/register).                      |
| `requireAuth()`        | igual                        | Redirige a `/login` si no hay sesión BFF válida.                                |
| `requireRole(allowed)` | igual                        | Tras `requireAuth`, redirige a `/access-denied` si el rol no está en `allowed`. |
| `AUTH_ROUTES`          | exportado desde `session.ts` | Constantes de rutas (`login`, `dashboard`, `accessDenied`) para reutilizar.     |

La página **`/access-denied`** (`app/(protected)/access-denied/page.tsx`) es estática en mensaje; enlaza de vuelta al panel.

---

## 9. Cliente HTTP del BFF (`server/bff/api-client.ts`)

- **`apiFetch(path, options)`**
  - Añade `Cookie` con `buildUpstreamCookieHeader()` (todo el jar de la petición actual a Next).
  - En `POST`/`PUT`/`PATCH`/`DELETE`, si hay valor en `XSRF-TOKEN`, envía `X-XSRF-TOKEN`.
  - Si `body` es string y no hay `Content-Type`, fija `application/json`.
  - **401** y `!skipAuthRedirect`: intenta `clearAuthCookies()` y `clearBffSessionCookie()`, luego `redirect('/login')`. En contextos donde Next **no** permite mutar cookies (p. ej. algunos RSC), el `try/catch` vacío evita romper; el redirect igual ocurre.
  - **403** y `redirectOnForbidden`: `redirect('/access-denied')`.

- **`apiGetJson<T>(path)`**
  - Atajo `GET` + JSON; pasa `redirectOnForbidden: true`. Si `!res.ok` tras los redirects, lanza `Error`.

**Base URL:** `API_URL` o, si no existe, `NEXT_PUBLIC_API_URL` (`server/bff/config.ts`). En desarrollo se desactiva la verificación estricta de certificados TLS (`NODE_TLS_REJECT_UNAUTHORIZED`) para APIs locales con HTTPS autofirmado.

**Rutas de auth** centralizadas en `server/bff/api-paths.ts` (`BFF_API`: `login`, `register`, `logout`, `csrfToken`). Las rutas bajo `/user/...` se referencian como strings en `data.ts` / `actions.ts` alineadas con el API.

---

## 10. Errores de formulario y tipos

- **`auth/types.ts`:** `AuthRole`, `AuthLoginResponse`, `AuthUser`, tipos de resultado de acciones (`ActionResult`), payload de registro, enlaces de navegación (`NavLink`, iconos).
- **`auth/backend-errors.ts`:** traduce `errorCode` / `errors[]` del API (incl. alias PascalCase → UPPER_SNAKE) a mensajes y `fieldErrors` para `use-form`.

---

## 11. Estructura de archivos relevante

```
server/
  bff/
    config.ts              # getApiBase, TLS dev
    api-paths.ts           # BFF_API: /auth/*
    cookie-names.ts        # JWT cookie name, XSRF constantes
    forward-set-cookie.ts  # Set-Cookie API → cookies() Next
    upstream-cookies.ts    # Cookie header upstream, clearAuthCookies, clearStaleAntiforgeryBeforeAuth
    api-client.ts          # apiFetch, apiGetJson
    logout-upstream.ts     # POST /auth/logout dedicado
  auth/
    bff-session.ts         # firmar / leer tea_bff_session
    session.ts             # getSession, requireAuth, requireRole, setSessionFromAuthResponse, clearSession

app/
  (auth)/
    actions.ts             # loginAction, registerAction, logoutAction, completeSignInAfterUpstreamAuth
    login/page.tsx         # getSession → redirect dashboard si ya logueado
    register/page.tsx      # mismo patrón
  (protected)/
    layout.tsx             # requireAuth + SidebarContainer(role)
    access-denied/page.tsx
    admin/
      layout.tsx           # requireRole(['admin'])
      users/
        data.ts            # getUsers, getUserById (apiFetch)
        actions.ts         # CRUD usuarios vía apiFetch + revalidatePath
        …                  # componentes cliente, formularios, schemas

auth/
  types.ts
  backend-errors.ts

auth.md                    # este documento
```

---

## 12. Variables de entorno

| Variable                          | Uso                                                                                                                                |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_API_URL` o `API_URL` | Base del API .NET. El servidor prefiere `API_URL` si está definida.                                                                |
| `BFF_SESSION_SECRET`              | Secreto HMAC para `tea_bff_session`. **Obligatoria en producción.** En desarrollo hay fallback débil.                              |
| `BFF_ACCESS_TOKEN_COOKIE_NAME`    | Opcional. Debe coincidir con el nombre de cookie JWT en .NET (por defecto `access_token`). Usada al limpiar cookies en logout/401. |

---

## 13. Qué **no** forma parte de esta arquitectura (actual)

- **AuthContext / useAuth** como fuente principal de seguridad (el control es servidor + cookie firmada + API).
- **Fetch desde el navegador al API** como estrategia principal para datos protegidos.
- **Endpoint de refresh** explícito en el BFF; la sesión BFF caduca a 24 h; el JWT del API puede caducar antes (ver limitaciones).
- **Bearer manual** en el cliente para rutas protegidas habituales.

---

## 14. Limitaciones y buenas prácticas

1. **Sincronía BFF vs API:** si el JWT expira antes que `tea_bff_session`, el usuario puede ver layout “logueado” hasta que una llamada `apiFetch` reciba **401** y dispare limpieza + redirect.
2. **Rol en cookie firmada:** debe coincidir con login/register; si el rol cambia en el API, hace falta nuevo login o un endpoint de sincronización en BFF (no implementado).
3. **Limpieza de cookies:** `shouldClearAuthRelatedCookie` cubre `tea_bff_session`, `XSRF-TOKEN`, cookie JWT configurable, `.AspNetCore*` y nombres con `Antiforgery`. Si el API añade nombres nuevos, actualiza `upstream-cookies.ts`.
4. **Producción:** `BFF_SESSION_SECRET` larga y aleatoria; no reutilices el valor de desarrollo.
5. **401 en RSC:** la limpieza de cookies puede no aplicarse en todos los contextos; el redirect a login sigue siendo el comportamiento observable.

---

## 15. Resumen en una frase

**Next replica en su origen las cookies de sesión del API, añade una cookie firmada con claims y rol para SSR, y las llamadas al .NET desde servidor reenvían ese jar y el token CSRF en mutaciones, con redirecciones en 401/403 y gates `requireAuth` / `requireRole` en layouts; login y registro usan `fetch` directo al API seguido de unificación de sesión y obtención de CSRF.**
