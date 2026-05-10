import 'server-only'

import { redirect } from 'next/navigation'
import type { AuthLoginResponse, AuthRole } from '@/auth/types'
import {
  clearBffSessionCookie,
  readBffSessionPayload,
  setBffSessionCookie,
  type BffSessionPayload,
} from '@/server/auth/bff-session'

const ROUTES = {
  login: '/login',
  dashboard: '/dashboard',
  accessDenied: '/access-denied',
} as const

export type Session = BffSessionPayload

/** Sesión BFF firmada (servidor). No expone JWT al cliente. */
export async function getSession(): Promise<Session | null> {
  return readBffSessionPayload()
}

// devuelve el userId a través de la bff-session
export async function getUserId(): Promise<number | null> {
  const session = await getSession()
  return session?.sub ?? null
}
export async function getUserEmail(): Promise<string | null> {
  const session = await getSession()
  return session?.email ?? null
}

export async function requireAuth(): Promise<Session> {
  const s = await getSession()
  if (!s) {
    redirect(ROUTES.login)
  }
  return s
}

export async function requireRole(allowed: readonly AuthRole[]): Promise<Session> {
  const s = await requireAuth()
  if (!allowed.includes(s.role)) {
    redirect(ROUTES.accessDenied)
  }
  return s
}

/** Tras login/register OK: persiste claims de UI en cookie firmada (además de cookies API reenviadas). */
export async function setSessionFromAuthResponse(body: AuthLoginResponse): Promise<void> {
  await setBffSessionCookie({
    sub: body.id,
    email: body.email,
    userName: body.userName,
    fullName: body.fullName,
    role: body.role,
  })
}

export async function clearSession(): Promise<void> {
  await clearBffSessionCookie()
}

export { ROUTES as AUTH_ROUTES }
