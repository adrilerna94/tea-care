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

// Temporal para maquetar con mocks sin login real. Luego poner en false.
const DEV_BYPASS_AUTH = true

const MOCK_ADMIN_SESSION: Session = {
  sub: 'mock-admin-id',
  email: 'admin@mock.local',
  userName: 'mockadmin',
  fullName: 'Mock Admin',
  role: 'admin',
}

/** Sesión BFF firmada (servidor). No expone JWT al cliente. */
export async function getSession(): Promise<Session | null> {
  if (DEV_BYPASS_AUTH) return MOCK_ADMIN_SESSION
  return readBffSessionPayload()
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
