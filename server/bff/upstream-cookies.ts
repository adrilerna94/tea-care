import 'server-only'

import { cookies } from 'next/headers'
import { getAccessTokenCookieName, XSRF_TOKEN_COOKIE } from '@/server/bff/cookie-names'

/** Builds a `Cookie` header to forward the browser→Next cookie jar to the API. */
export async function buildUpstreamCookieHeader(): Promise<string> {
  const store = await cookies()
  return store
    .getAll()
    .map((c) => `${c.name}=${c.value}`)
    .join('; ')
}

/**
 * True si la cookie debe borrarse en logout / sesión inválida / antes de un nuevo login.
 * Incluye JWT, CSRF explícito, cookie BFF y cookies internas de antiforgery de ASP.NET.
 */
function shouldClearAuthRelatedCookie(name: string): boolean {
  if (name === 'tea_bff_session') return true
  if (name === XSRF_TOKEN_COOKIE) return true
  if (name === getAccessTokenCookieName()) return true
  // Antiforgery interna: .AspNetCore.Antiforgery.* y variantes
  if (name.startsWith('.AspNetCore')) return true
  if (name.includes('Antiforgery')) return true
  return false
}

/**
 * Quita solo cookies CSRF / antiforgery antiguas antes de POST login o register
 * (IgnoreAntiforgery en esos endpoints). Evita pares desincronizados tras logout → login rápido.
 */
export async function clearStaleAntiforgeryBeforeAuth(): Promise<void> {
  const store = await cookies()
  for (const c of store.getAll()) {
    const n = c.name
    if (
      n === XSRF_TOKEN_COOKIE ||
      n.startsWith('.AspNetCore') ||
      n.includes('Antiforgery')
    ) {
      store.delete(n)
    }
  }
}

/** Limpia cookies de sesión API + BFF (logout, 401, o barrido final tras logout upstream). */
export async function clearAuthCookies(): Promise<void> {
  const store = await cookies()
  for (const c of store.getAll()) {
    if (shouldClearAuthRelatedCookie(c.name)) {
      store.delete(c.name)
    }
  }
}
