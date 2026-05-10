'use client'

import { useState, useTransition } from 'react'
import { Baby } from 'lucide-react'
import { Button, cn } from '@/components/ui/button'
import {
  FormSelect,
  FormSelectContent,
  FormSelectItem,
  FormSelectTrigger,
  FormSelectValue,
} from '@/components/ui/select'
import { formFieldControlClass, formLabelClass } from '@/components/ui/form-field-classes'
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
import { ActivityStatusBadge } from '../../../_shared/components/activity-status-badge'
import type { GroupedCarerActivity, GroupedChild } from '../../../_shared/types'

export interface CarerRegisterModalProps {
  activity: GroupedCarerActivity | null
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

  const body = (
    <div className="flex flex-col gap-6">
      {activity?.children.map((child, idx) => (
        <ChildRegisterForm
          key={child.userActivityId}
          child={child}
          index={idx}
          total={activity.children.length}
          onSuccess={() => {}}
        />
      ))}
      <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
        <Button type="button" variant="ghost" onClick={onClose}>
          Cerrar
        </Button>
      </div>
    </div>
  )

  if (isDesktop) {
    return (
      <DialogForm
        open={isOpen}
        onClose={onClose}
        title={activity?.title ?? 'Registrar actividad'}
        description="Registra el progreso de la sesión para cada child"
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
      title={activity?.title ?? 'Registrar actividad'}
      description="Registra el progreso de la sesión para cada child"
      variant="create"
    >
      {body}
    </DrawerForm>
  )
}

function ChildRegisterForm({
  child,
  index,
  total,
  onSuccess,
}: {
  child: GroupedChild
  index: number
  total: number
  onSuccess: () => void
}) {
  const [isPending, startTransition] = useTransition()
  const [saved, setSaved] = useState(false)
  const { toast } = useToast()
  const { register, handleSubmit, setValue, watch, reset } =
    useAppForm<RegisterLogSchema>(registerLogSchema, {
      status: 'completed',
      notes: '',
      date: todayIso(),
    })
  const statusValue = watch('status')

  const onValid = (data: RegisterLogSchema) => {
    startTransition(async () => {
      const result = await registerActivityLogAction(child.userActivityId, data)
      if (result.success) {
        setSaved(true)
        reset()
        onSuccess()
        return
      }
      toast({
        title: `Error al guardar registro de ${child.childFullName}`,
        variant: 'error',
      })
    })
  }

  return (
    <div
      className={cn(
        'rounded-xl border p-4 flex flex-col gap-3 transition-colors',
        saved ? 'border-emerald-200 bg-emerald-50' : 'border-slate-200',
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Baby className="h-4 w-4 text-slate-400" strokeWidth={2} aria-hidden />
          <span className="text-sm font-semibold text-slate-900">
            {child.childFullName ?? '—'}
          </span>
          {total > 1 && (
            <span className="text-xs text-slate-400">
              {index + 1}/{total}
            </span>
          )}
        </div>
        <div className="flex items-center gap-1.5">
          {child.lastLogDate && !saved && (
            <>
              <ActivityStatusBadge status={child.currentStatus} />
              <span className="text-xs text-slate-400">último: {child.lastLogDate}</span>
            </>
          )}
          {saved && (
            <span className="text-xs font-semibold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
              Guardado ✓
            </span>
          )}
        </div>
      </div>

      {!saved && (
        <form className="flex flex-col gap-3" onSubmit={handleSubmit(onValid)} noValidate>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col">
              <label
                className={formLabelClass}
                htmlFor={`status-${child.userActivityId}`}
              >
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
                <FormSelectTrigger id={`status-${child.userActivityId}`}>
                  <FormSelectValue placeholder="Estado" />
                </FormSelectTrigger>
                <FormSelectContent>
                  {STATUS_OPTIONS.map(({ value, label }) => (
                    <FormSelectItem key={value} value={value}>
                      {label}
                    </FormSelectItem>
                  ))}
                </FormSelectContent>
              </FormSelect>
            </div>
            <div className="flex flex-col">
              <label className={formLabelClass} htmlFor={`date-${child.userActivityId}`}>
                Fecha
              </label>
              <input
                id={`date-${child.userActivityId}`}
                type="date"
                {...register('date')}
                className={formFieldControlClass}
              />
            </div>
          </div>
          <div className="flex flex-col">
            <label className={formLabelClass} htmlFor={`notes-${child.userActivityId}`}>
              Notas (opcional)
            </label>
            <textarea
              id={`notes-${child.userActivityId}`}
              rows={2}
              {...register('notes')}
              className={`${formFieldControlClass} h-auto py-2`}
              placeholder="Observaciones…"
            />
          </div>
          <div className="flex justify-end">
            <Button type="submit" disabled={isPending}>
              {isPending ? 'Guardando…' : 'Guardar registro'}
            </Button>
          </div>
        </form>
      )}
    </div>
  )
}
