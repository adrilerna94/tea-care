<<<<<<< HEAD
import Loginform from './components/Loginform'

export default function LoginPage() {
  return <Loginform />
=======
import Link from 'next/link'
import { ButtonLink } from '@/components/ui/button'

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-[#f3f5f7]">
      <div className="mx-auto flex min-h-screen max-w-[1100px] items-center justify-center px-6">
        <section className="w-full max-w-[560px] border border-slate-200 bg-white px-14 py-14 shadow-sm">
          <h1 className="text-center text-4xl font-extrabold tracking-tight">
            Iniciar sesión
          </h1>
          <p className="mt-2 text-center text-sm text-slate-500">
            Pantalla en construcción.
          </p>

          <div className="mt-10 flex flex-col items-center gap-4">
            <ButtonLink href="/" variant="ghost" className="w-full justify-center">
              Volver a la landing
            </ButtonLink>

            <p className="text-center text-sm text-slate-600">
              ¿Todavía sin cuenta?{' '}
              <Link href="/register" className="text-blue-700 underline">
                Regístrate aquí
              </Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  )
>>>>>>> e9c8e8f (feat: add landing page and sidenav)
}
