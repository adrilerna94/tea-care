'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { setAuth } from '@/auth/actions'

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL ?? ''

export function useLoginForm(next: string) {
  const router = useRouter()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)

    try {
      const res = await fetch(`${API_BASE}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim().toLowerCase(), password }),
      })

      const data = await res.json().catch(() => ({}))

      if (!res.ok) {
        setError(data?.message ?? 'Error al iniciar sesión')
        return
      }

      await setAuth({ accessToken: data.accessToken, role: data.role, user: data.user })
      router.replace(next)
    } catch {
      setError('Error de conexión')
    } finally {
      setLoading(false)
    }
  }

  return {
    email,
    setEmail,
    password,
    setPassword,
    error,
    loading,
    handleSubmit,
  }
}
