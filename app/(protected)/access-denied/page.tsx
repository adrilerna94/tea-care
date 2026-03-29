import Link from 'next/link'

export default function AccessDeniedPage() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 p-8 text-center">
      <h1 className="text-xl font-semibold text-slate-900">Acceso denegado</h1>
      <p className="max-w-md text-sm text-slate-600">
        No tienes permisos para ver esta sección. Si crees que es un error, contacta con
        un administrador.
      </p>
      <Link
        href="/dashboard"
        className="text-sm font-semibold text-slate-800 underline underline-offset-2"
      >
        Volver al panel
      </Link>
    </div>
  )
}
