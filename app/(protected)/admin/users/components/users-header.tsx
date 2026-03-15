import { Button } from '@/components/ui/button'

export default function UsersHeader() {
  return (
    <div className="mb-6 flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
          Usuarios
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Gestiona los usuarios de la plataforma.
        </p>
      </div>

      <Button>Crear usuario</Button>
    </div>
  )
}
