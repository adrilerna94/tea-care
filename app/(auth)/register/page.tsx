import { Suspense } from 'react'
import { redirect } from 'next/navigation'
import { getSession } from '@/server/auth/session'
import RegisterForm from './components/register-form'

export default async function RegisterPage() {
  const session = await getSession()
  if (session) {
    redirect('/dashboard')
  }

  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">Cargando...</div>
      }
    >
      <RegisterForm />
    </Suspense>
  )
}
