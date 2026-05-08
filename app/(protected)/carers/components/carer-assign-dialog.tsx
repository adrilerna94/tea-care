'use client'

import { useState, useEffect, useTransition } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { DialogForm } from '@/components/ui/dialog-form'
import { useAppForm } from '@/hooks/use-form'
import { useToast } from '@/hooks/use-toast'
import type { TherapistCarerView } from '@/types/api'
import type { CarerResponse } from '../types'
import { searchCarerByEmailSchema } from '../schemas/therapist-carers-schemas'
import { getCarerByEmail } from '../data'
import { assignCarerAction } from '../actions'
import { isCarerAlreadyAssigned } from '../utils'
import { ActivityAvatar } from './activity-avatar'

interface CarerAssignDialogProps {
  isOpen: boolean
  onClose: () => void
  therapistId: string
  therapistCarers: TherapistCarerView[]
  onSuccess: (carerId: string, carerFullName: string) => void
}

export function CarerAssignDialog({
  isOpen,
  onClose,
  therapistId,
  therapistCarers,
  onSuccess,
}: CarerAssignDialogProps) {
  const [carerResult, setCarerResult] = useState<CarerResponse | null>(null)
  const [isAssigning, startAssignTransition] = useTransition()
  const { toast } = useToast()

  const form = useAppForm(searchCarerByEmailSchema)

  useEffect(() => {
    if (!isOpen) {
      form.reset()
      setCarerResult(null)
    }
  }, [isOpen])

  const onSearch = form.handleSubmit(async ({ email }) => {
    setCarerResult(null)
    const result = await getCarerByEmail(email)
    if (result.success) {
      if (isCarerAlreadyAssigned(result.data.id, therapistCarers)) {
        form.setError('email', { message: 'Este cuidador ya está asignado' })
      } else {
        setCarerResult(result.data)
      }
    } else {
      if (result.fieldErrors?.length) {
        form.setFieldErrors(result.fieldErrors)
      } else {
        form.setGlobalError(result.globalError ?? 'Error inesperado')
      }
    }
  })

  function handleAssign() {
    if (!carerResult) return
    startAssignTransition(async () => {
      const result = await assignCarerAction(therapistId, carerResult.id)
      if (result.success) {
        const fullName =
          [carerResult.firstName, carerResult.lastName].filter(Boolean).join(' ') ||
          carerResult.email
        toast({ title: 'Cuidador asignado correctamente', variant: 'success' })
        onSuccess(carerResult.id, fullName)
        onClose()
      } else if (result.alreadyExists) {
        setCarerResult(null)
        form.setError('email', { message: 'Este cuidador ya está asignado' })
      } else {
        form.setGlobalError(result.error ?? 'No se pudo asignar el cuidador')
      }
    })
  }

  return (
    <DialogForm
      open={isOpen}
      onClose={onClose}
      title="Asignar cuidador"
      description="Busca un cuidador por email para asignarlo a tu lista."
      className="max-w-lg"
    >
      <div className="flex flex-col gap-4">
        {/* Search section */}
        <form onSubmit={onSearch} className="flex flex-col gap-1">
          <label className="text-sm font-medium text-[--text-primary]">
            Buscar cuidador por email
          </label>
          <div className="flex gap-2">
            <Input
              {...form.register('email')}
              placeholder="correo@ejemplo.com"
              className="rounded-xl flex-1"
            />
            <Button
              type="submit"
              disabled={form.isSubmitting}
              className="rounded-xl shrink-0"
            >
              {form.isSubmitting ? '…' : 'Buscar'}
            </Button>
          </div>
          {form.errors.email && (
            <p className="text-xs text-red-500">{form.errors.email.message}</p>
          )}
          {form.errors.root && (
            <p className="text-xs text-red-500">{form.errors.root.message}</p>
          )}
        </form>

        {/* Result section */}
        {carerResult && (
          <div className="flex items-center gap-3 rounded-lg p-3 border border-[--border]">
            <ActivityAvatar
              fullName={
                [carerResult.firstName, carerResult.lastName].filter(Boolean).join(' ') ||
                carerResult.email
              }
              size="sm"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-[--text-primary] truncate">
                {[carerResult.firstName, carerResult.lastName]
                  .filter(Boolean)
                  .join(' ') || '—'}
              </p>
              <p className="text-xs text-[--text-muted] truncate">{carerResult.email}</p>
            </div>
            <Button
              className="rounded-lg px-3 py-1 text-xs shrink-0"
              onClick={handleAssign}
              disabled={isAssigning}
            >
              {isAssigning ? '…' : 'Asignar'}
            </Button>
          </div>
        )}

        {/* Already assigned section */}
        {therapistCarers.length > 0 && (
          <div className="flex flex-col gap-2">
            <p className="text-xs font-semibold text-[--text-muted] uppercase tracking-wide">
              Cuidadores asignados
            </p>
            <div className="flex flex-col gap-1 max-h-48 overflow-y-auto">
              {therapistCarers.map((carer) => (
                <div
                  key={carer.carerId}
                  className="flex items-center gap-3 rounded-lg px-3 py-2 bg-[--bg-subtle]"
                >
                  <ActivityAvatar
                    fullName={carer.carerFullName ?? carer.carerEmail}
                    size="sm"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[--text-primary] truncate">
                      {carer.carerFullName ?? '—'}
                    </p>
                    <p className="text-xs text-[--text-muted] truncate">
                      {carer.carerEmail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </DialogForm>
  )
}
