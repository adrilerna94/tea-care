'use client'

import { X } from 'lucide-react'
import type { Category } from '../types'
import { toRelativeImagePath } from '../utils'
import CreateCategoryForm from './create-category-form'

type CreateCategoryDialogProps = {
  open: boolean
  mode: 'create' | 'edit'
  category?: Category | null
  onClose: () => void
  onSuccess: () => void
}

export default function CreateCategoryDialog({
  open,
  mode,
  category,
  onClose,
  onSuccess,
}: CreateCategoryDialogProps) {
  if (!open) return null

  const initialValues =
    mode === 'edit' && category
      ? {
          name: category.name,
          urlImage: toRelativeImagePath(category.urlImage) ?? '',
        }
      : undefined

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
      <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white shadow-xl">
        <div className="flex items-start justify-between border-b border-slate-100 px-6 py-5">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              {mode === 'create' ? 'Crear categoría' : 'Editar categoría'}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {mode === 'create'
                ? 'Añade una nueva categoría.'
                : 'Modifica los datos de la categoría.'}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 transition hover:bg-slate-100"
            aria-label="Cerrar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6">
          <CreateCategoryForm
            mode={mode}
            initialValues={initialValues}
            onSuccess={onSuccess}
            onCancel={onClose}
            editingCategoryId={mode === 'edit' && category ? category.id : undefined}
          />
        </div>
      </div>
    </div>
  )
}
