'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { DialogForm } from '@/components/ui/dialog-form'
import {
  FormSelect,
  FormSelectTrigger,
  FormSelectValue,
  FormSelectContent,
  FormSelectItem,
} from '@/components/ui/select'
import type { CarerFilters } from '../types'

interface CarerFilterDialogProps {
  isOpen: boolean
  onClose: () => void
  filters: CarerFilters
  onApply: (partial: Partial<Omit<CarerFilters, 'search'>>) => void
  onClear: () => void
}

export function CarerFilterDialog({
  isOpen,
  onClose,
  filters,
  onApply,
  onClear,
}: CarerFilterDialogProps) {
  const [local, setLocal] = useState({
    progressStatus: filters.progressStatus,
    city: filters.city,
  })

  function handleApply() {
    onApply(local)
    onClose()
  }

  function handleClear() {
    setLocal({ progressStatus: '', city: '' })
    onClear()
    onClose()
  }

  return (
    <DialogForm
      open={isOpen}
      onClose={onClose}
      title="Filtrar cuidadores"
      className="max-w-md"
    >
      <div className="flex flex-col gap-4">
        <div>
          <label className="text-sm font-medium text-[--text-primary] mb-1.5 block">
            Progreso
          </label>
          <FormSelect
            value={local.progressStatus || '__all__'}
            onValueChange={(v: string) =>
              setLocal((p) => ({
                ...p,
                progressStatus: (v === '__all__'
                  ? ''
                  : v) as CarerFilters['progressStatus'],
              }))
            }
          >
            <FormSelectTrigger>
              <FormSelectValue />
            </FormSelectTrigger>
            <FormSelectContent>
              <FormSelectItem value="__all__">Todos</FormSelectItem>
              <FormSelectItem value="completed">Completado (100%)</FormSelectItem>
              <FormSelectItem value="in_progress">En progreso (1–99%)</FormSelectItem>
              <FormSelectItem value="not_started">Sin progreso (0%)</FormSelectItem>
            </FormSelectContent>
          </FormSelect>
        </div>

        <div>
          <label className="text-sm font-medium text-[--text-primary] mb-1.5 block">
            Ciudad
          </label>
          <Input
            placeholder="Ej. Barcelona"
            value={local.city}
            onChange={(e) => setLocal((p) => ({ ...p, city: e.target.value }))}
          />
        </div>

        <div className="flex gap-2 pt-2">
          <Button variant="ghost" className="flex-1 rounded-xl" onClick={handleClear}>
            Limpiar filtros
          </Button>
          <Button
            className="flex-1 rounded-xl bg-[--btn-primary-bg] text-[--btn-primary-fg] hover:opacity-90"
            onClick={handleApply}
          >
            Aplicar filtros
          </Button>
        </div>
      </div>
    </DialogForm>
  )
}
