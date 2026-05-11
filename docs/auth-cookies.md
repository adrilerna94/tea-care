# Cookies de autenticación y CORS

> Referencia de configuración de cookies de sesión y CORS para entender cómo
> funciona la autenticación en local y producción.

---

## Cookies implicadas

| Cookie | Quién la crea | Dónde vive | Propósito |
|--------|--------------|-----------|-----------|
| `tea_bff_session` | Next.js BFF (`server/auth/bff-session.ts`) | Browser | Sesión firmada con HMAC — contiene `role`, `sub`, `email`, etc. Nunca expone el JWT al cliente |
| `access_token` | .NET API | Browser | JWT de acceso. El BFF lo reenvía al backend en cada petición |
| `refresh_token` | .NET API | Browser | Token de refresco |
| `XSRF-TOKEN` | .NET API | Browser | Token CSRF (httpOnly=false para que JS pueda leerlo) |

El patrón es BFF: el browser **nunca llama directamente** al backend .NET. Llama a Next.js,
que reenvía las cookies del browser al backend mediante `buildUpstreamCookieHeader()`.

---

## SameSite — qué significa cada valor

| Valor | Cuándo envía la cookie el browser | Requiere `Secure` |
|-------|----------------------------------|-------------------|
| `Lax` | Peticiones same-site + navegación top-level entre sitios (clic en enlace) | No |
| `Strict` | Solo peticiones same-site | No |
| `None` | Todas las peticiones, incluyendo cross-site (iframes, embeds) | **Sí — sin `Secure` el browser la rechaza silenciosamente** |

**Same-site = mismo dominio, el puerto no cuenta.**
`localhost:3000` y `localhost:7216` son same-site. `SameSite=None` no tiene sentido
para una app first-party y solo se usa en contextos cross-site reales (embeds, iframes).

---

## Configuración por entorno

### `tea_bff_session` — `server/auth/bff-session.ts`

```typescript
const isProduction = process.env.VERCEL_ENV === 'production'

{
  httpOnly: true,
  secure: isProduction,                          // false en local (HTTPS via mkcert no requiere flag)
  sameSite: isProduction ? 'strict' : 'lax',    // lax en local y preview
  path: '/',
  maxAge: 86400,
}
```

`VERCEL_ENV` toma tres valores:
- `'production'` — deploy en el dominio de producción
- `'preview'` — deploy de PR en Vercel
- `undefined` — local (`next dev` o `vercel dev`) — **no definir en `.env.local`**

### Cookies del backend .NET — `appsettings.json`

```
Producción:   SameSite=Strict  (correcto)
Desarrollo:   SameSite=None    (funciona porque ASP.NET añade Secure automáticamente
                                al correr sobre HTTPS con SecurePolicy.SameAsRequest)
```

---

## Matriz de configuración final

| Entorno | `tea_bff_session` | Backend cookies | Secure |
|---------|------------------|-----------------|--------|
| Local (`next dev`) | `Lax` | `None` + `Secure` (ASP.NET auto) | Sí (mkcert) |
| Preview (Vercel) | `Lax` | — | Sí (Vercel) |
| Producción (Vercel) | `Strict` | `Strict` | Sí (Vercel) |

---

## CORS

El backend declara los orígenes permitidos en `appsettings.json → Cors.AllowedOrigins`.
CORS solo afecta a llamadas **browser → servidor**. Las llamadas servidor → servidor
(Next.js → .NET API) ignoran CORS completamente.

Reglas duras para auth con cookies:
- La lista de orígenes debe ser **explícita** (nunca `*`)
- El servidor debe responder con `Access-Control-Allow-Credentials: true`

Orígenes configurados actualmente: `localhost:3000`, `localhost:3001`, `localhost:7216`,
`https://tea-care.vercel.app`. Si el dominio de producción real cambia, hay que añadirlo aquí.

---

## Bug resuelto (mayo 2026)

**Síntoma:** `/activities` redirigía a `/access-denied` en local aunque el usuario
tenía `role=carer` o `role=therapist`.

**Causa:** `bff-session.ts` tenía `sameSite: 'none'` hardcodeado con `secure: false`
en local. Chrome 80+ rechaza silenciosamente cookies `SameSite=None` sin `Secure`.
La cookie `tea_bff_session` nunca llegaba al servidor → `getSession()` devolvía `null`.

**Fix:** `sameSite: isProduction ? 'strict' : 'lax'` en `setBffSessionCookie()`.

---

## Archivos clave

| Archivo | Descripción |
|---------|-------------|
| `server/auth/bff-session.ts` | Creación, firma y lectura de `tea_bff_session` |
| `server/auth/session.ts` | `getSession()`, `requireAuth()`, `requireRole()` |
| `server/bff/upstream-cookies.ts` | Reenvío de cookies browser → backend .NET |
| `server/bff/api-client.ts` | Cliente HTTP del BFF; limpia sesión en 401 |
| `.env.local` | `BFF_SESSION_SECRET` (mín. 32 chars), sin `VERCEL_ENV` |
