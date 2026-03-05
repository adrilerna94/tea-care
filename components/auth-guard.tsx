'use client'

import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { useAuth } from '@/hooks/use-auth'

type AuthGuardProps = {
  children: React.ReactNode
  redirectPath?: string
}

export function AuthGuard({ children, redirectPath = '/login' }: AuthGuardProps) {
  const router = useRouter()
  const { isAuthenticated, isReady } = useAuth()

  useEffect(() => {
    if (!isReady) return
    if (!isAuthenticated) {
      const url = new URL(redirectPath, window.location.origin)
      const next = typeof window !== 'undefined' ? window.location.pathname : ''
      if (next && next !== redirectPath) url.searchParams.set('next', next)
      router.replace(url.pathname + url.search)
    }
  }, [isAuthenticated, isReady, redirectPath, router])

  if (!isReady || !isAuthenticated) return null

  return <>{children}</>
}
