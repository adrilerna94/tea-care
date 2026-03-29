import 'server-only'

import { cookies } from 'next/headers'
import { BFF_API } from '@/server/bff/api-paths'
import { getApiBase } from '@/server/bff/config'
import { buildUpstreamCookieHeader } from '@/server/bff/upstream-cookies'
import { XSRF_REQUEST_HEADER, XSRF_TOKEN_COOKIE } from '@/server/bff/cookie-names'

/**
 * POST /auth/logout al API: sin cuerpo ni `Content-Type` (evita 400 por binding / body vacío).
 * El backend responde 204 No Content y emite Set-Cookie que borran JWT + CSRF.
 * Si el API usa `[IgnoreAntiforgeryToken]` en logout, la cabecera CSRF es opcional; se envía si existe.
 */
export async function postLogoutToUpstream(): Promise<Response> {
  const h = new Headers()

  const cookieHeader = await buildUpstreamCookieHeader()
  if (cookieHeader) {
    h.set('Cookie', cookieHeader)
  }

  const csrf = (await cookies()).get(XSRF_TOKEN_COOKIE)?.value
  if (csrf) {
    h.set(XSRF_REQUEST_HEADER, csrf)
  }

  return fetch(`${getApiBase()}${BFF_API.logout}`, {
    method: 'POST',
    headers: h,
  })
}
