'use client'

import { X } from 'lucide-react'
import type { Activity } from '../types'
import type { CreateActivityFormValues } from '../schemas/create-activity-schema'
import CreateActivityForm from './create-activity-form'

type CreateActivityDialogProps = {
  open: boolean
  mode: 'create' | 'edit'
  activity?: Activity | null
  onClose: () => void
  onSubmit: (values: CreateActivityFormValues) => void
}

export default function CreateActivityDialog({
  open,
  mode,
  activity,
  onClose,
  onSubmit,
}: CreateActivityDialogProps) {
  if (!open) return null

  const initialValues =
    mode === 'edit' && activity
      ? {
          title: activity.title,
          objective: activity.objective ?? '',
          category: activity.category,
          materials: activity.materials ?? '',
          steps: activity.steps ?? '',
          imageUrl: activity.imageUrl ?? '',
        }
      : undefined

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 p-0 sm:flex sm:items-center sm:justify-center sm:p-4">
      <div className="absolute inset-0" onClick={onClose} aria-hidden />

      <div className="absolute bottom-0 left-0 right-0 w-full rounded-t-2xl border border-slate-200 bg-white shadow-xl sm:relative sm:bottom-auto sm:left-auto sm:right-auto sm:max-h-[90vh] sm:max-w-3xl sm:overflow-y-auto sm:rounded-2xl">
        <div className="flex items-start justify-between border-b border-slate-100 px-6 py-5">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              {mode === 'create' ? 'Crear actividad' : 'Editar actividad'}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {mode === 'create'
                ? 'Añade una nueva actividad.'
                : 'Modifica los datos de la actividad.'}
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
          <CreateActivityForm
            mode={mode}
            initialValues={initialValues}
            onSuccess={onClose}
            onCancel={onClose}
            onSubmitActivity={onSubmit}
          />
        </div>
      </div>
    </div>
  )
}
