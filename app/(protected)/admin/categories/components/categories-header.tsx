'use client'

import { Button } from '@/components/ui/button'

type CategoriesHeaderProps = {
  onCreateCategory?: () => void
}

export default function CategoriesHeader({ onCreateCategory }: CategoriesHeaderProps) {
  return (
    <div className="mb-6 flex min-w-0 items-center justify-between gap-4">
      <div className="min-w-0">
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
          Categorías
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Gestiona las categorías de la plataforma.
        </p>
      </div>

      <Button
        type="button"
        onClick={onCreateCategory}
        className="hidden shrink-0 md:inline-flex"
      >
        Crear categoría
      </Button>
    </div>
  )
}
