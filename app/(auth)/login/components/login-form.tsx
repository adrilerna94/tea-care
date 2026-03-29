'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAppForm } from '@/hooks/use-form'
import { loginSchema } from '@/schema'
import { loginAction } from '@/app/(auth)/actions'

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false)
  const { register, handleSubmit, errors, isSubmitting, setGlobalError } =
    useAppForm(loginSchema)

  const onSubmit = handleSubmit(async (data) => {
    const result = await loginAction(data)
    if (!result.success) {
      setGlobalError(result.globalError ?? 'Credenciales incorrectas')
    }
  })

  return (
    <main className="min-h-screen bg-[#f3f5f7]">
      <div className="mx-auto flex min-h-screen max-w-[1100px] items-center justify-center px-4 sm:px-6">
        <section className="w-full max-w-[560px] border border-slate-200 bg-white px-6 py-10 shadow-sm sm:px-10 sm:py-12">
          <h1 className="text-center text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Iniciar sesión
          </h1>

          <form onSubmit={onSubmit} className="mt-8" noValidate>
            <div className="flex flex-col gap-4">
              <label className="flex flex-col gap-1">
                <span className="text-sm font-medium text-slate-700">Email</span>
                <input
                  type="email"
                  placeholder="tucorreo@email.com"
                  className="rounded-md border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
                  {...register('email')}
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
                )}
              </label>

              <label className="flex flex-col gap-1">
                <span className="text-sm font-medium text-slate-700">Contraseña</span>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••"
                    className="w-full rounded-md border border-slate-200 px-3 py-2 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
                    {...register('password')}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute inset-y-0 right-3 flex items-center text-slate-400 hover:text-slate-600"
                    aria-label={
                      showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'
                    }
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1 text-xs text-red-600">{errors.password.message}</p>
                )}
              </label>
            </div>

            {errors.root && (
              <p className="mt-3 text-center text-sm text-red-600" role="alert">
                {errors.root.message}
              </p>
            )}

            <div className="mt-6 flex flex-col items-center gap-3">
              <Button type="submit" disabled={isSubmitting} className="w-full">
                {isSubmitting ? 'Entrando...' : 'Entrar'}
              </Button>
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
