'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAppForm } from '@/hooks/use-form'
import { registerSchema } from '@/schema'
import { registerAction } from '@/app/(auth)/actions'

const inputClass =
  'w-full rounded-md border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-400'
const labelClass = 'flex flex-col gap-1'
const labelTextClass = 'text-sm font-medium text-slate-700'
const errorClass = 'mt-1 text-xs text-red-600'

export default function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false)
  const { register, handleSubmit, errors, isSubmitting, setFieldErrors, setGlobalError } =
    useAppForm(registerSchema)

  const onSubmit = handleSubmit(async (data) => {
    const result = await registerAction(data)
    if (!result.success) {
      if (result.fieldErrors?.length) {
        setFieldErrors(result.fieldErrors)
      } else {
        setGlobalError(result.globalError ?? 'Error inesperado')
      }
    }
  })

  return (
    <main className="min-h-screen bg-[#f3f5f7]">
      <div className="mx-auto flex min-h-screen max-w-[1100px] items-center justify-center px-4 py-12 sm:px-6">
        <section className="w-full max-w-[760px] border border-slate-200 bg-white px-6 py-10 shadow-sm sm:px-10 sm:py-12">
          <h1 className="text-center text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Crear cuenta
          </h1>
          <p className="mt-2 text-center text-sm text-slate-500">
            Completa el formulario para registrarte en Tea Care
          </p>

          <form onSubmit={onSubmit} className="mt-8" noValidate>
            {/* ── Global error ── */}
            {errors.root && (
              <div
                role="alert"
                className="mb-6 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                {errors.root.message}
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {/* Correo */}
              <label className={labelClass}>
                <span className={labelTextClass}>
                  Correo <span className="text-red-500">*</span>
                </span>
                <input
                  type="email"
                  placeholder="tucorreo@email.com"
                  className={inputClass}
                  {...register('email')}
                />
                {errors.email && <p className={errorClass}>{errors.email.message}</p>}
              </label>

              {/* Nombre de usuario */}
              <label className={labelClass}>
                <span className={labelTextClass}>
                  Nombre de usuario <span className="text-red-500">*</span>
                </span>
                <input
                  type="text"
                  placeholder="usuario123"
                  className={inputClass}
                  {...register('userName')}
                />
                {errors.userName && (
                  <p className={errorClass}>{errors.userName.message}</p>
                )}
              </label>

              {/* Nombre */}
              <label className={labelClass}>
                <span className={labelTextClass}>
                  Nombre <span className="text-red-500">*</span>
                </span>
                <input
                  type="text"
                  placeholder="Juan"
                  className={inputClass}
                  {...register('firstName')}
                />
                {errors.firstName && (
                  <p className={errorClass}>{errors.firstName.message}</p>
                )}
              </label>

              {/* Apellido */}
              <label className={labelClass}>
                <span className={labelTextClass}>
                  Apellido <span className="text-red-500">*</span>
                </span>
                <input
                  type="text"
                  placeholder="García"
                  className={inputClass}
                  {...register('lastName')}
                />
                {errors.lastName && (
                  <p className={errorClass}>{errors.lastName.message}</p>
                )}
              </label>

              {/* Contraseña — full width */}
              <label className={`${labelClass} sm:col-span-2`}>
                <span className={labelTextClass}>
                  Contraseña <span className="text-red-500">*</span>
                </span>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Mínimo 8 caracteres"
                    className={`${inputClass} pr-10`}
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
                  <p className={errorClass}>{errors.password.message}</p>
                )}
              </label>

              {/* Rol — full width */}
              <fieldset className="sm:col-span-2">
                <legend className={`${labelTextClass} mb-2`}>
                  Rol <span className="text-red-500">*</span>
                </legend>
                <div className="flex gap-6">
                  <label className="flex cursor-pointer items-center gap-2">
                    <input
                      type="radio"
                      value="carer"
                      className="accent-slate-800"
                      {...register('role')}
                    />
                    <span className="text-sm text-slate-700">Cuidador</span>
                  </label>
                  <label className="flex cursor-pointer items-center gap-2">
                    <input
                      type="radio"
                      value="therapist"
                      className="accent-slate-800"
                      {...register('role')}
                    />
                    <span className="text-sm text-slate-700">Terapeuta</span>
                  </label>
                </div>
                {errors.role && <p className={errorClass}>{errors.role.message}</p>}
              </fieldset>

              {/* ── Separator ── */}
              <div className="sm:col-span-2">
                <p className="text-xs font-medium uppercase tracking-widest text-slate-400">
                  Datos opcionales
                </p>
                <hr className="mt-1 border-slate-200" />
              </div>

              {/* Teléfono */}
              <label className={labelClass}>
                <span className={labelTextClass}>Teléfono</span>
                <input
                  type="tel"
                  placeholder="+34600000000"
                  className={inputClass}
                  {...register('phone')}
                />
                {errors.phone && <p className={errorClass}>{errors.phone.message}</p>}
              </label>

              {/* Dirección */}
              <label className={labelClass}>
                <span className={labelTextClass}>Dirección</span>
                <input
                  type="text"
                  placeholder="Calle Mayor 1"
                  className={inputClass}
                  {...register('address')}
                />
              </label>

              {/* Ciudad */}
              <label className={labelClass}>
                <span className={labelTextClass}>Ciudad</span>
                <input
                  type="text"
                  placeholder="Madrid"
                  className={inputClass}
                  {...register('city')}
                />
              </label>

              {/* Código postal */}
              <label className={labelClass}>
                <span className={labelTextClass}>Código postal</span>
                <input
                  type="text"
                  placeholder="28001"
                  className={inputClass}
                  {...register('postalCode')}
                />
              </label>

              {/* Municipio */}
              <label className={labelClass}>
                <span className={labelTextClass}>Municipio</span>
                <input
                  type="text"
                  placeholder="Alcobendas"
                  className={inputClass}
                  {...register('municipality')}
                />
              </label>

              {/* Provincia */}
              <label className={labelClass}>
                <span className={labelTextClass}>Provincia</span>
                <input
                  type="text"
                  placeholder="Madrid"
                  className={inputClass}
                  {...register('province')}
                />
              </label>
            </div>

            <div className="mt-8 flex flex-col items-center gap-3">
              <Button type="submit" disabled={isSubmitting} className="w-full">
                {isSubmitting ? 'Registrando...' : 'Crear cuenta'}
              </Button>
            </div>
          </form>

          <p className="mt-6 text-center text-sm text-slate-600">
            ¿Ya tienes cuenta?{' '}
            <Link href="/login" className="font-semibold text-slate-800 hover:underline">
              Inicia sesión
            </Link>
          </p>
        </section>
      </div>
    </main>
  )
}
