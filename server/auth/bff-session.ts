import 'server-only'

import { createHmac, timingSafeEqual } from 'crypto'
import { cookies } from 'next/headers'
import type { AuthRole } from '@/auth/types'

export const BFF_SESSION_COOKIE = 'tea_bff_session'

export type BffSessionPayload = {
  v: 1
  sub: number
  email: string
  userName: string
  fullName: string
  role: AuthRole
  exp: number
}

const MAX_AGE_SEC = 60 * 60 * 24 // 24h, alineado con sesión típica

function getSecret(): string {
  const s = process.env.BFF_SESSION_SECRET
  if (s) return s
  if (!process.env.VERCEL_ENV) {
    return '__dev_only_bff_session_change_me__'
  }
  throw new Error('BFF_SESSION_SECRET is required in production')
}

function sign(payload: string): string {
  return createHmac('sha256', getSecret()).update(payload).digest('base64url')
}

export function encodeBffSession(data: Omit<BffSessionPayload, 'v' | 'exp'>): string {
  const exp = Math.floor(Date.now() / 1000) + MAX_AGE_SEC
  const body: BffSessionPayload = { v: 1, exp, ...data }
  const payload = Buffer.from(JSON.stringify(body), 'utf8').toString('base64url')
  const sig = sign(payload)
  return `${payload}.${sig}`
}

export function decodeBffSession(token: string): BffSessionPayload | null {
  const dot = token.lastIndexOf('.')
  if (dot <= 0) return null
  const payload = token.slice(0, dot)
  const sig = token.slice(dot + 1)
  const expected = sign(payload)
  try {
    if (sig.length !== expected.length) return null
    if (!timingSafeEqual(Buffer.from(sig, 'utf8'), Buffer.from(expected, 'utf8')))
      return null
  } catch {
    return null
  }
  try {
    const parsed = JSON.parse(
      Buffer.from(payload, 'base64url').toString('utf8'),
    ) as BffSessionPayload
    if (parsed.v !== 1 || typeof parsed.exp !== 'number') return null
    if (parsed.exp < Math.floor(Date.now() / 1000)) return null
    return parsed
  } catch {
    return null
  }
}

export async function setBffSessionCookie(
  payload: Omit<BffSessionPayload, 'v' | 'exp'>,
): Promise<void> {
  const store = await cookies()
  const value = encodeBffSession(payload)
  const isProduction = process.env.VERCEL_ENV === 'production'
  store.set(BFF_SESSION_COOKIE, value, {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? 'strict' : 'lax',
    path: '/',
    maxAge: MAX_AGE_SEC,
  })
}

export async function clearBffSessionCookie(): Promise<void> {
  const store = await cookies()
  store.delete(BFF_SESSION_COOKIE)
}

export async function readBffSessionPayload(): Promise<BffSessionPayload | null> {
  const store = await cookies()
  const raw = store.get(BFF_SESSION_COOKIE)?.value
  if (!raw) return null
  return decodeBffSession(raw)
}
