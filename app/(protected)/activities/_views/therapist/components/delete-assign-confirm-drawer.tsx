'use client'

import { useTransition } from 'react'
import { Trash2 } from 'lucide-react'
import { DrawerForm } from '@/components/ui/drawer-form'
import { Button } from '@/components/ui/button'
import { toastSuccess, toastError } from '@/lib/toast-adapters'
import { unassignActivityAction } from '../actions'
import type { TherapistActivityView } from '../../../types'

interface DeleteAssignConfirmDrawerProps {
  open: boolean
  onClose: () => void
  activity: TherapistActivityView
  onSuccess: () => void
}

export function DeleteAssignConfirmDrawer({
  open,
  onClose,
  activity,
  onSuccess,
}: DeleteAssignConfirmDrawerProps) {
  const [isPending, startTransition] = useTransition()

  const assignment = activity.carerAssignments[0]
  const userActivityId = assignment.userActivityId

  const handleConfirm = () => {
    startTransition(async () => {
      try {
        await unassignActivityAction(userActivityId)
        toastSuccess(
          'Asignación eliminada',
          'La asignación se ha eliminado correctamente.',
        )
        onSuccess()
      } catch {
        toastError('Error al eliminar', 'No se pudo eliminar la asignación.')
      }
    })
  }

  return (
    <DrawerForm
      open={open}
      onClose={onClose}
      title="Eliminar asignación"
      variant="delete"
    >
      <h2 className="text-xl font-bold text-slate-900 mb-4 pr-10">Eliminar asignación</h2>

      <dl className="rounded-xl border border-slate-200 bg-slate-50 divide-y divide-slate-100 text-sm">
        <div className="flex items-center gap-3 px-4 py-2.5">
          <dt className="w-24 shrink-0 text-slate-500 font-medium">Actividad</dt>
          <dd className="text-slate-900 font-semibold truncate">{activity.title}</dd>
        </div>
        <div className="flex items-center gap-3 px-4 py-2.5">
          <dt className="w-24 shrink-0 text-slate-500 font-medium">Cuidador</dt>
          <dd className="text-slate-900 truncate">{assignment.carerFullName}</dd>
        </div>
        {assignment.childFullName && (
          <div className="flex items-center gap-3 px-4 py-2.5">
            <dt className="w-24 shrink-0 text-slate-500 font-medium">Niño</dt>
            <dd className="text-slate-900 truncate">{assignment.childFullName}</dd>
          </div>
        )}
      </dl>

      <p className="mt-3 text-sm text-slate-500">
        Esta acción eliminará la asignación de forma permanente y no se puede deshacer.
      </p>

      <div className="mt-5 flex items-center justify-end gap-2">
        <Button
          variant="ghost"
          className="rounded-xl"
          onClick={onClose}
          disabled={isPending}
        >
          Cancelar
        </Button>
        <button
          type="button"
          onClick={handleConfirm}
          disabled={isPending}
          className="inline-flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-100 disabled:opacity-50"
        >
          <Trash2 className="h-4 w-4" aria-hidden />
          {isPending ? 'Eliminando…' : 'Eliminar asignación'}
        </button>
      </div>
    </DrawerForm>
  )
}
