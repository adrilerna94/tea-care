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

    const KNOWN_EMAILS = ['terapeuta@gmail.com', 'cuidador@gmail.com', 'admin@gmail.com']

    const normalizedEmail = email.trim().toLowerCase()

    // MVP (login simulado): si el email no está en los de prueba -> register
    // TODO: cuando el backend distinga USER_NOT_FOUND (404 o code),
    // usar esa respuesta en vez de esta lista.
    if (normalizedEmail && !KNOWN_EMAILS.includes(normalizedEmail)) {
      router.push(`/register?email=${encodeURIComponent(normalizedEmail)}`)
      return
    }
    setLoading(true)

    try {
      const res = await fetch(`${API_BASE}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: normalizedEmail, password }),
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
