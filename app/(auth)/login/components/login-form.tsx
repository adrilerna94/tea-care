'use client'

import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { useState } from 'react'
import { ButtonLink } from '@/components/ui/button'
import { setAuth } from '@/auth/actions'

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL ?? ''

export default function LoginForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const next = searchParams.get('next') ?? '/dashboard'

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

  return (
    <main className="min-h-screen bg-[#f3f5f7]">
      <div className="mx-auto flex min-h-screen max-w-[1100px] items-center justify-center px-4 sm:px-6">
        <section className="w-full max-w-[560px] border border-slate-200 bg-white px-6 py-10 shadow-sm sm:px-10 sm:py-12">
          <h1 className="text-center text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Iniciar sesión
          </h1>

          <p className="mt-2 text-center text-sm text-slate-500">
            Contraseña <code className="rounded bg-slate-100 px-1">1234</code>. Emails de
            prueba: terapeuta@gmail.com, cuidador@gmail.com, admin@gmail.com
          </p>

          <form onSubmit={handleSubmit} className="mt-8">
            <div className="flex flex-col gap-4">
              <label className="flex flex-col gap-1">
                <span className="text-sm font-medium text-slate-700">Email</span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="rounded-md border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
                  placeholder="tu@email.com"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="text-sm font-medium text-slate-700">Contraseña</span>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="rounded-md border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
                  placeholder="••••"
                />
              </label>
            </div>

            {error && (
              <p className="mt-3 text-center text-sm text-red-600" role="alert">
                {error}
              </p>
            )}

            <div className="mt-6 flex flex-col items-center gap-3">
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-50"
              >
                {loading ? 'Entrando...' : 'Entrar'}
              </button>

              <ButtonLink href="/" variant="ghost" className="w-full justify-center">
                Volver a la landing
              </ButtonLink>
            </div>
          </form>

          <p className="mt-6 text-center text-sm text-slate-600">
            ¿Todavía sin cuenta?{' '}
            <Link
              href="/register"
              className="font-semibold text-slate-800 hover:underline"
            >
              Regístrate aquí
            </Link>
          </p>
        </section>
      </div>
    </main>
  )
}
