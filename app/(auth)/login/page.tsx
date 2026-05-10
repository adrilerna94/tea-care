import { Suspense } from 'react'
import { redirect } from 'next/navigation'
import { getSession } from '@/server/auth/session'
import LoginForm from './components/login-form'

export default async function LoginPage() {
  const session = await getSession()
  const role = session?.role
  if (role === 'carer') {
    redirect('/sos')
  }
  if (role === 'therapist') {
    redirect('/carers')
  }

  if (role === 'admin') {
    redirect('/admin/users')
  }

  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">Cargando...</div>
      }
    >
      <LoginForm />
    </Suspense>
  )
}
