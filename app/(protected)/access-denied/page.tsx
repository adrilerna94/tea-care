import { logoutAction } from '@/app/(auth)/actions'

export default function AccessDeniedPage() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 p-8 text-center">
      <h1 className="text-xl font-semibold text-slate-900">
        <strong>Acceso denegado</strong>
      </h1>
      <p className="max-w-md text-sm text-slate-600">
        No tienes permisos para ver esta sección. Si crees que es un error, contacta con
        un administrador.
      </p>
      <div className="mt-auto flex flex-col items-center pt-6">
        <form action={logoutAction}>
          <button
            type="submit"
            className="inline-flex w-full max-w-[200px] items-center justify-center gap-2 rounded-md border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
          >
            Volver a login
          </button>
        </form>
      </div>
    </div>
  )
}
