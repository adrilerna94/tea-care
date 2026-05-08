'use client'

import { useEffect, useTransition } from 'react'
import { Button } from '@/components/ui/button'
import {
  FormSelect,
  FormSelectContent,
  FormSelectItem,
  FormSelectTrigger,
  FormSelectValue,
} from '@/components/ui/select'
import {
  formErrorClass,
  formFieldControlClass,
  formLabelClass,
} from '@/components/ui/form-field-classes'
import { DialogForm } from '@/components/ui/dialog-form'
import { DrawerForm } from '@/components/ui/drawer-form'
import { useMediaQuery } from '@/hooks/use-media-query'
import { useAppForm } from '@/hooks/use-form'
import { useToast } from '@/hooks/use-toast'
import { registerActivityLogAction } from '../../../actions'
import {
  registerLogSchema,
  type RegisterLogSchema,
} from '../../../_shared/schemas/activity-schemas'
import { STATUS_OPTIONS } from '../../../_shared/utils'
import type { CarerActivity } from '../../../_shared/types'

export interface CarerRegisterModalProps {
  activity: CarerActivity | null
  isOpen: boolean
  onClose: () => void
}

function todayIso(): string {
  return new Date().toISOString().slice(0, 10)
}

export function CarerRegisterModal({
  activity,
  isOpen,
  onClose,
}: CarerRegisterModalProps) {
  const isDesktop = useMediaQuery('(min-width: 768px)')
  const [isPending, startTransition] = useTransition()
  const { toast } = useToast()

  const {
    register,
    handleSubmit,
    errors,
    isSubmitting,
    setValue,
    watch,
    setFieldErrors,
    setGlobalError,
    reset,
  } = useAppForm<RegisterLogSchema>(registerLogSchema, {
    status: 'completed',
    notes: '',
    date: todayIso(),
  })

  const statusValue = watch('status')

  useEffect(() => {
    if (isOpen) {
      reset({ status: 'completed', notes: '', date: todayIso() })
    }
  }, [isOpen, reset])

  const onValid = (data: RegisterLogSchema) => {
    if (!activity) return
    startTransition(async () => {
      const result = await registerActivityLogAction(activity.userActivityId, data)
      if (result.success) {
        toast({ title: 'Registro guardado correctamente', variant: 'success' })
        reset()
        onClose()
        return
      }
      if (result.fieldErrors) setFieldErrors(result.fieldErrors)
      if (result.globalError) setGlobalError(result.globalError)
      toast({
        title: 'No se pudo guardar el registro',
        description: result.globalError,
        variant: 'error',
      })
    })
  }

  const submitting = isSubmitting || isPending

  const body = (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit(onValid)} noValidate>
      {activity && (
        <p className="text-sm text-slate-600">
          Registrando avance de{' '}
          <span className="font-semibold text-slate-900">{activity.title}</span>
        </p>
      )}

      <div className="flex flex-col">
        <label className={formLabelClass} htmlFor="register-status">
          Estado
        </label>
        <FormSelect
          value={statusValue}
          onValueChange={(v) =>
            setValue('status', v as RegisterLogSchema['status'], {
              shouldValidate: true,
              shouldDirty: true,
            })
          }
        >
          <FormSelectTrigger id="register-status" aria-invalid={!!errors.status}>
            <FormSelectValue placeholder="Selecciona un estado" />
          </FormSelectTrigger>
          <FormSelectContent>
            {STATUS_OPTIONS.map(({ value, label }) => (
              <FormSelectItem key={value} value={value}>
                {label}
              </FormSelectItem>
            ))}
          </FormSelectContent>
        </FormSelect>
        {errors.status && <p className={formErrorClass}>{errors.status.message}</p>}
      </div>

      <div className="flex flex-col">
        <label className={formLabelClass} htmlFor="register-date">
          Fecha
        </label>
        <input
          id="register-date"
          type="date"
          aria-invalid={!!errors.date}
          {...register('date')}
          className={formFieldControlClass}
        />
        {errors.date && <p className={formErrorClass}>{errors.date.message}</p>}
      </div>

      <div className="flex flex-col">
        <label className={formLabelClass} htmlFor="register-notes">
          Notas (opcional)
        </label>
        <textarea
          id="register-notes"
          rows={4}
          aria-invalid={!!errors.notes}
          {...register('notes')}
          className={`${formFieldControlClass} h-auto py-3`}
          placeholder="Observaciones del registro…"
        />
        {errors.notes && <p className={formErrorClass}>{errors.notes.message}</p>}
      </div>

      {errors.root && <p className={formErrorClass}>{errors.root.message}</p>}

      <div className="flex flex-col gap-2 pt-2 sm:flex-row sm:justify-end">
        <Button type="button" variant="ghost" onClick={onClose} disabled={submitting}>
          Cancelar
        </Button>
        <Button type="submit" disabled={submitting}>
          {submitting ? 'Guardando…' : 'Guardar registro'}
        </Button>
      </div>
    </form>
  )

  if (isDesktop) {
    return (
      <DialogForm
        open={isOpen}
        onClose={onClose}
        title="Registrar actividad"
        description="Anota el progreso de la sesión"
        variant="create"
      >
        {body}
      </DialogForm>
    )
  }

  return (
    <DrawerForm
      open={isOpen}
      onClose={onClose}
      title="Registrar actividad"
      description="Anota el progreso de la sesión"
      variant="create"
    >
      {body}
    </DrawerForm>
  )
}
