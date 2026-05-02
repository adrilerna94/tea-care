'use client'

import { CreateButton } from '@/components/ui/create-button'

type CategoriesHeaderProps = {
  onCreateCategory?: () => void
}

export default function CategoriesHeader({ onCreateCategory }: CategoriesHeaderProps) {
  return (
    <div className="mb-6 flex min-w-0 flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
          Categorías
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Gestiona las categorías de la plataforma.
        </p>
      </div>

      <CreateButton onClick={() => onCreateCategory?.()} label="Crear categoría" />
    </div>
  )
}
