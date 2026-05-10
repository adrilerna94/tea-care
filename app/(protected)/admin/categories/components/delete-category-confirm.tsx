'use client'

import { Button } from '@/components/ui/button'
import type { Category } from '../types'

type DeleteCategoryConfirmProps = {
  open: boolean
  category?: Category | null
  onClose: () => void
  onConfirm: () => void
  loading?: boolean
  error?: string | null
}

export default function DeleteCategoryConfirm({
  open,
  category,
  onClose,
  onConfirm,
  loading = false,
  error = null,
}: DeleteCategoryConfirmProps) {
  if (!open || !category) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white shadow-xl">
        <div className="border-b border-slate-100 px-6 py-5">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Borrar categoría
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            ¿Seguro que quieres borrar la categoría{' '}
            <span className="font-semibold text-slate-700">{category.name}</span>?
          </p>
        </div>

        <div className="flex flex-col-reverse gap-3 px-6 py-5 sm:flex-row sm:justify-end">
          {error && (
            <p
              role="alert"
              className="w-full rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 sm:col-span-2"
            >
              {error}
            </p>
          )}
          <Button type="button" variant="ghost" onClick={onClose} disabled={loading}>
            Cancelar
          </Button>
          <Button
            type="button"
            className="bg-red-600 text-white hover:bg-red-700"
            onClick={onConfirm}
            disabled={loading}
          >
            {loading ? 'Borrando…' : 'Borrar categoría'}
          </Button>
        </div>
      </div>
    </div>
  )
}
