'use client'

import { CreateButton } from '@/components/ui/create-button'

type RolesHeaderProps = {
  onCreateRole?: () => void
  overlayOpen?: boolean
}

export default function RolesHeader({ onCreateRole, overlayOpen }: RolesHeaderProps) {
  return (
    <div className="mb-6 flex min-w-0 items-center justify-between gap-4">
      <div className="min-w-0">
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">Roles</h1>
        <p className="mt-2 text-sm text-slate-500">
          Gestiona los roles del sistema y sus permisos.
        </p>
      </div>

      <CreateButton
        onClick={() => onCreateRole?.()}
        label="Crear rol"
        hidden={overlayOpen}
      />
    </div>
  )
}
