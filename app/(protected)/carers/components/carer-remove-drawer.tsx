'use client'

import { useTransition } from 'react'
import { Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { DrawerForm } from '@/components/ui/drawer-form'
import type { TherapistCarerView } from '@/types/api'

interface CarerRemoveDrawerProps {
  carer: TherapistCarerView | null
  isOpen: boolean
  onClose: () => void
  onConfirm: (relationshipId: string) => void
}

export function CarerRemoveDrawer({
  carer,
  isOpen,
  onClose,
  onConfirm,
}: CarerRemoveDrawerProps) {
  const [isPending, startTransition] = useTransition()

  function handleConfirm() {
    if (!carer) return
    startTransition(() => {
      onConfirm(carer.relationshipId)
      onClose()
    })
  }

  const fullName = carer
    ? (carer.carerFullName ?? `${carer.carerFirstName} ${carer.carerLastName}`)
    : ''

  return (
    <DrawerForm
      open={isOpen}
      onClose={onClose}
      title="¿Eliminar relación?"
      variant="delete"
    >
      <div className="flex flex-col items-center gap-4 pt-4 pb-2">
        <div className="rounded-full bg-red-50 p-4">
          <Trash2 className="h-8 w-8 text-red-500" aria-hidden />
        </div>
        <div className="text-center">
          <p className="font-semibold text-[--text-primary] text-lg mb-2">
            ¿Eliminar relación?
          </p>
          <p className="text-sm text-[--text-secondary]">
            Se eliminará la relación con <span className="font-medium">{fullName}</span>.
            El historial de actividades y progreso se conservará. Esta acción no se puede
            deshacer desde esta pantalla.
          </p>
        </div>
        <div className="flex gap-2 w-full pt-2">
          <Button
            variant="ghost"
            className="flex-1 rounded-xl"
            onClick={onClose}
            disabled={isPending}
          >
            Cancelar
          </Button>
          <Button
            className="flex-1 rounded-xl bg-red-600 hover:bg-red-700 text-white"
            onClick={handleConfirm}
            disabled={isPending}
          >
            {isPending ? '…' : 'Eliminar relación'}
          </Button>
        </div>
      </div>
    </DrawerForm>
  )
}
