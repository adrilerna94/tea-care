'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { ButtonLink } from '@/components/ui/button'

export default function RegisterPage() {
  const searchParams = useSearchParams()
  const email = searchParams.get('email') ?? ''

  return (
    <main className="min-h-screen bg-[#f3f5f7]">
      <div className="mx-auto flex min-h-screen max-w-[1100px] items-center justify-center px-4 sm:px-6">
        <section className="w-full max-w-[560px] border border-slate-200 bg-white px-6 py-10 shadow-sm sm:px-10 sm:py-12">
          <h1 className="text-center text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Register
          </h1>

          <p className="mt-2 text-center text-sm text-slate-500">
            Formulario pendiente. Esta pantalla está lista para recibir el email desde
            login.
          </p>

          {email ? (
            <p className="mt-4 text-center text-sm text-slate-700">
              Email recibido: <code className="rounded bg-slate-100 px-1">{email}</code>
            </p>
          ) : (
            <p className="mt-4 text-center text-sm text-slate-700">
              (No se ha recibido email por query)
            </p>
          )}

          <div className="mt-8 flex flex-col gap-3">
            <ButtonLink href="/login" variant="primary" className="w-full justify-center">
              Iniciar sesión
            </ButtonLink>

            <Link
              href="/"
              className="text-center text-sm font-semibold text-slate-800 hover:underline"
            >
              Volver a la landing
            </Link>
          </div>
        </section>
      </div>
    </main>
  )
}
