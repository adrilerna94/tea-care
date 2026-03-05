import { AuthData, ApiRole } from './types'

const STORAGE_KEY = 'auth'

export function getAuth(): AuthData | null {
  if (typeof window === 'undefined') return null
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return null
  try {
    const data = JSON.parse(raw) as AuthData
    if (data?.accessToken && data?.role && data?.user) return data
    return null
  } catch {
    return null
  }
}

export function getRole(): ApiRole | null {
  const auth = getAuth()
  return auth?.role ?? null
}

export function isAuthenticated(): boolean {
  return getAuth() !== null
}
