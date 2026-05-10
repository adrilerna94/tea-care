'use client'

import { useEffect, useState } from 'react'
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
import type { ActivityFilters, ActivityStatus } from '../../../_shared/types'
import {
  CATEGORY_NAMES,
  SPECIALTY_OPTIONS,
  STATUS_OPTIONS,
  THERAPIST_OPTIONS,
} from '../../../_shared/utils'

export interface CarerFilterModalProps {
  isOpen: boolean
  onClose: () => void
  filters: ActivityFilters
  onApply: (partial: Partial<ActivityFilters>) => void
  onClear: () => void
}

const ANY_VALUE = '__any__'

export function CarerFilterModal({
  isOpen,
  onClose,
  filters,
  onApply,
  onClear,
}: CarerFilterModalProps) {
  const isDesktop = useMediaQuery('(min-width: 768px)')

  const [draft, setDraft] = useState<ActivityFilters>(filters)

  useEffect(() => {
    if (isOpen) setDraft(filters)
  }, [isOpen, filters])

  const toggleCategory = (name: string) => {
    setDraft((prev) => ({
      ...prev,
      categories: prev.categories.includes(name)
        ? prev.categories.filter((c) => c !== name)
        : [...prev.categories, name],
    }))
  }

  const toggleStatus = (status: Exclude<ActivityStatus, null>) => {
    setDraft((prev) => ({
      ...prev,
      statuses: prev.statuses.includes(status)
        ? prev.statuses.filter((s) => s !== status)
        : [...prev.statuses, status],
    }))
  }

  const handleApply = () => {
    onApply(draft)
    onClose()
  }

  const handleClear = () => {
    onClear()
    onClose()
  }

  const body = (
    <div className="flex flex-col gap-5">
      <fieldset className="flex flex-col gap-2">
        <legend className={formLabelClass}>Categorías</legend>
        <div className="flex flex-wrap gap-2">
          {CATEGORY_NAMES.map((name) => {
            const active = draft.categories.includes(name)
            return (
              <button
                key={name}
                type="button"
                aria-pressed={active}
                onClick={() => toggleCategory(name)}
                className={cn(
                  'rounded-full border px-3 py-1.5 text-xs font-medium transition',
                  active
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100',
                )}
              >
                {name}
              </button>
            )
          })}
        </div>
      </fieldset>

      <fieldset className="flex flex-col gap-2">
        <legend className={formLabelClass}>Estado</legend>
        <div className="flex flex-wrap gap-2">
          {STATUS_OPTIONS.map(({ value, label }) => {
            const active = draft.statuses.includes(value)
            return (
              <button
                key={value}
                type="button"
                aria-pressed={active}
                onClick={() => toggleStatus(value)}
                className={cn(
                  'rounded-full border px-3 py-1.5 text-xs font-medium transition',
                  active
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100',
                )}
              >
                {label}
              </button>
            )
          })}
        </div>
      </fieldset>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col">
          <label className={formLabelClass} htmlFor="filter-therapist">
            Terapeuta
          </label>
          <FormSelect
            value={draft.therapist || ANY_VALUE}
            onValueChange={(v) =>
              setDraft((prev) => ({ ...prev, therapist: v === ANY_VALUE ? '' : v }))
            }
          >
            <FormSelectTrigger id="filter-therapist">
              <FormSelectValue placeholder="Todos" />
            </FormSelectTrigger>
            <FormSelectContent>
              <FormSelectItem value={ANY_VALUE}>Todos</FormSelectItem>
              {THERAPIST_OPTIONS.map((name) => (
                <FormSelectItem key={name} value={name}>
                  {name}
                </FormSelectItem>
              ))}
            </FormSelectContent>
          </FormSelect>
        </div>

        <div className="flex flex-col">
          <label className={formLabelClass} htmlFor="filter-specialty">
            Especialidad
          </label>
          <FormSelect
            value={draft.specialty || ANY_VALUE}
            onValueChange={(v) =>
              setDraft((prev) => ({ ...prev, specialty: v === ANY_VALUE ? '' : v }))
            }
          >
            <FormSelectTrigger id="filter-specialty">
              <FormSelectValue placeholder="Todas" />
            </FormSelectTrigger>
            <FormSelectContent>
              <FormSelectItem value={ANY_VALUE}>Todas</FormSelectItem>
              {SPECIALTY_OPTIONS.map((name) => (
                <FormSelectItem key={name} value={name}>
                  {name}
                </FormSelectItem>
              ))}
            </FormSelectContent>
          </FormSelect>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col">
          <label className={formLabelClass} htmlFor="filter-date-from">
            Desde
          </label>
          <input
            id="filter-date-from"
            type="date"
            value={draft.dateFrom}
            onChange={(e) => setDraft((prev) => ({ ...prev, dateFrom: e.target.value }))}
            className={formFieldControlClass}
          />
        </div>
        <div className="flex flex-col">
          <label className={formLabelClass} htmlFor="filter-date-to">
            Hasta
          </label>
          <input
            id="filter-date-to"
            type="date"
            value={draft.dateTo}
            onChange={(e) => setDraft((prev) => ({ ...prev, dateTo: e.target.value }))}
            className={formFieldControlClass}
          />
        </div>
      </div>

      <div className="flex flex-col gap-2 pt-2 sm:flex-row sm:justify-end">
        <Button type="button" variant="ghost" onClick={handleClear}>
          Limpiar filtros
        </Button>
        <Button type="button" onClick={handleApply}>
          Aplicar filtros
        </Button>
      </div>
    </div>
  )

  if (isDesktop) {
    return (
      <DialogForm
        open={isOpen}
        onClose={onClose}
        title="Filtrar actividades"
        description="Acota la lista por categoría, estado, terapeuta o fecha"
      >
        {body}
      </DialogForm>
    )
  }

  return (
    <DrawerForm
      open={isOpen}
      onClose={onClose}
      title="Filtrar actividades"
      description="Acota la lista por categoría, estado, terapeuta o fecha"
    >
      {body}
    </DrawerForm>
  )
}
