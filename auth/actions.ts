import { AuthData } from '@/auth/types'

const STORAGE_KEY = 'auth'

export const AUTH_CHANGE_EVENT = 'auth-change'

function notifyAuthChange() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(AUTH_CHANGE_EVENT))
  }
}

export function setAuth(data: AuthData): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  notifyAuthChange()
}

export function clearAuth(): void {
  if (typeof window === 'undefined') return
  localStorage.removeItem(STORAGE_KEY)
  notifyAuthChange()
}
