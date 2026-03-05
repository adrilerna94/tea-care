'use client'

import { useCallback, useEffect, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import type { AuthData, ApiRole } from '@/auth/types'
import { setAuth, clearAuth, AUTH_CHANGE_EVENT } from '@/auth/actions'
import { getAuth } from '@/auth/data'

export function useAuth(): {
  auth: AuthData | null
  role: ApiRole | null
  isAuthenticated: boolean
  isReady: boolean
  setAuth: typeof setAuth
  clearAuth: typeof clearAuth
} {
  const [authData, setAuthData] = useState<AuthData | null>(null)
  const [mounted, setMounted] = useState(false)

  const update = useCallback(() => {
    setAuthData(getAuth())
  }, [])

  useEffect(() => {
    setMounted(true)
    update()
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'auth' || e.key === null) update()
    }
    const onAuthChange = () => update()
    window.addEventListener('storage', onStorage)
    window.addEventListener(AUTH_CHANGE_EVENT, onAuthChange)
    return () => {
      window.removeEventListener('storage', onStorage)
      window.removeEventListener(AUTH_CHANGE_EVENT, onAuthChange)
    }
  }, [update])

  const setAuthWrapped = useCallback(
    (data: AuthData) => {
      setAuth(data)
      update()
    },
    [update],
  )
  const clearAuthWrapped = useCallback(() => {
    clearAuth()
    update()
  }, [update])

  if (!mounted) {
    return {
      auth: null,
      role: null,
      isAuthenticated: false,
      isReady: false,
      setAuth: setAuthWrapped,
      clearAuth: clearAuthWrapped,
    }
  }

  return {
    auth: authData,
    role: authData?.role ?? null,
    isAuthenticated: authData !== null,
    isReady: true,
    setAuth: setAuthWrapped,
    clearAuth: clearAuthWrapped,
  }
}

export function useAuthGuard(redirectPath = '/login') {
  const router = useRouter()
  const pathname = usePathname()
  const { isAuthenticated, isReady } = useAuth()

  useEffect(() => {
    if (!isReady || pathname === undefined) return
    if (!isAuthenticated) {
      const next =
        pathname && pathname !== redirectPath
          ? `?next=${encodeURIComponent(pathname)}`
          : ''
      router.replace(`${redirectPath}${next}`)
    }
  }, [isAuthenticated, isReady, pathname, redirectPath, router])

  return isAuthenticated
}
