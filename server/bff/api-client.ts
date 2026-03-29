import 'server-only'

import { redirect } from 'next/navigation'
import { cookies } from 'next/headers'
import { getApiBase } from '@/server/bff/config'
import {
  buildUpstreamCookieHeader,
  clearAuthCookies,
} from '@/server/bff/upstream-cookies'
import { clearBffSessionCookie } from '@/server/auth/bff-session'
import { XSRF_REQUEST_HEADER, XSRF_TOKEN_COOKIE } from '@/server/bff/cookie-names'

const APP_ROUTES = {
  login: '/login',
  accessDenied: '/access-denied',
} as const

const MUTATING = new Set(['POST', 'PUT', 'PATCH', 'DELETE'])

export type ApiFetchOptions = RequestInit & {
  /** When true, 401 does not clear session or redirect (login/register flows). */
  skipAuthRedirect?: boolean
  /** When true, 403 redirects to access-denied instead of throwing. */
  redirectOnForbidden?: boolean
}

/**
 * Server-side fetch to the .NET API. Forwards the Next cookie jar (BFF session + tokens).
 */
export async function apiFetch(
  path: string,
  options: ApiFetchOptions = {},
): Promise<Response> {
  const { skipAuthRedirect, redirectOnForbidden, headers, ...init } = options
  const method = (init.method ?? 'GET').toUpperCase()
  const h = new Headers(headers)

  const cookieHeader = await buildUpstreamCookieHeader()
  if (cookieHeader) {
    h.set('Cookie', cookieHeader)
  }

  if (MUTATING.has(method)) {
    const csrf = (await cookies()).get(XSRF_TOKEN_COOKIE)?.value
    if (csrf) {
      h.set(XSRF_REQUEST_HEADER, csrf)
    }
  }

  if (
    init.body !== undefined &&
    typeof init.body === 'string' &&
    !h.has('Content-Type')
  ) {
    h.set('Content-Type', 'application/json')
  }

  const url = `${getApiBase()}${path.startsWith('/') ? path : `/${path}`}`
  const response = await fetch(url, {
    ...init,
    method,
    headers: h,
  })

  if (response.status === 401 && !skipAuthRedirect) {
    try {
      await clearAuthCookies()
      await clearBffSessionCookie()
    } catch {
      /* Solo Server Actions y Route Handlers pueden mutar cookies; p. ej. getUsers() en RSC. */
    }
    redirect(APP_ROUTES.login)
  }

  if (response.status === 403 && redirectOnForbidden) {
    redirect(APP_ROUTES.accessDenied)
  }

  return response
}

export async function apiGetJson<T>(path: string): Promise<T> {
  const res = await apiFetch(path, { method: 'GET', redirectOnForbidden: true })
  if (!res.ok) {
    throw new Error(`API error ${res.status}`)
  }
  return res.json() as Promise<T>
}
