'use client'

import { Button } from '@/components/ui/button'

type UsersHeaderProps = {
  onCreateUser?: () => void
}

export default function UsersHeader({ onCreateUser }: UsersHeaderProps) {
  return (
    <div className="mb-6 flex min-w-0 items-center justify-between gap-4">
      <div className="min-w-0">
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
          Usuarios
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Gestiona los usuarios de la plataforma.
        </p>
      </div>

      <Button
        type="button"
        onClick={onCreateUser}
        className="hidden shrink-0 md:inline-flex"
      >
        Crear usuario
      </Button>
    </div>
  )
}
