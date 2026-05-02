'use client'

import { Button } from '@/components/ui/button'
import type { ActivityAdminView } from '../types'

type DeleteActivityConfirmProps = {
  open: boolean
  activity?: ActivityAdminView | null
  onClose: () => void
  onConfirm: () => void
  loading?: boolean
  error?: string | null
}

export default function DeleteActivityConfirm({
  open,
  activity,
  onClose,
  onConfirm,
  loading = false,
  error = null,
}: DeleteActivityConfirmProps) {
  if (!open || !activity) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white shadow-xl">
        <div className="border-b border-slate-100 px-6 py-5">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Borrar actividad
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            ¿Seguro que quieres borrar la actividad{' '}
            <span className="font-semibold text-slate-700">{activity.title}</span>?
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
          <Button type="button" variant="ghost" disabled={loading} onClick={onClose}>
            Cancelar
          </Button>
          <Button
            type="button"
            className="bg-red-600 text-white hover:bg-red-700"
            disabled={loading}
            onClick={onConfirm}
          >
            {loading ? 'Borrando…' : 'Borrar actividad'}
          </Button>
        </div>
      </div>
    </div>
  )
}
