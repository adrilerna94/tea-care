'use client'

import Link from 'next/link'
import { ButtonLink } from '@/components/ui/button'

export default function LoginForm() {
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
  }

  return (
    <main className="min-h-screen bg-[#f3f5f7]">
      <div className="mx-auto flex min-h-screen max-w-[1100px] items-center justify-center px-4 sm:px-6">
        <section className="w-full max-w-[560px] border border-slate-200 bg-white px-6 py-10 shadow-sm sm:px-10 sm:py-12">
          <h1 className="text-center text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Iniciar sesión
          </h1>

          <form onSubmit={handleSubmit} className="mt-8">
            <div className="flex flex-col gap-4">
              <label className="flex flex-col gap-1">
                <span className="text-sm font-medium text-slate-700">Email</span>
                <input
                  type="email"
                  required
                  className="rounded-md border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
                  placeholder="tu@email.com"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="text-sm font-medium text-slate-700">Contraseña</span>
                <input
                  type="password"
                  required
                  className="rounded-md border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
                  placeholder="••••"
                />
              </label>
            </div>

            <div className="mt-6 flex flex-col items-center gap-3">
              <button
                type="submit"
                className="w-full rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Entrar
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
