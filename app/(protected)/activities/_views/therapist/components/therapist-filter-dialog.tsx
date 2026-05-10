'use client'

import { useState, useEffect } from 'react'
import { DialogForm } from '@/components/ui/dialog-form'
import { Button } from '@/components/ui/button'
import {
  FormSelect,
  FormSelectTrigger,
  FormSelectValue,
  FormSelectContent,
  FormSelectItem,
} from '@/components/ui/select'
import type { TherapistActivityFilters } from '../../../types'

interface TherapistFilterDialogProps {
  isOpen: boolean
  onClose: () => void
  filters: TherapistActivityFilters
  onApply: (partial: Partial<TherapistActivityFilters>) => void
  onClear: () => void
  activeFilterCount: number
}

const CATEGORY_OPTIONS = [
  { value: '__all__', label: 'Todas las categorías' },
  { value: '1', label: 'Higiene personal' },
  { value: '2', label: 'Vestirse' },
  { value: '3', label: 'Alimentación' },
  { value: '4', label: 'Movilidad' },
  { value: '5', label: 'Comunicación' },
]

const PROGRESS_OPTIONS = [
  { value: '__all__', label: 'Todos los estados' },
  { value: 'completed', label: 'Completado (100%)' },
  { value: 'in_progress', label: 'En progreso (1–99%)' },
  { value: 'not_started', label: 'Sin progreso (0%)' },
]

export function TherapistFilterDialog({
  isOpen,
  onClose,
  filters,
  onApply,
  onClear,
  activeFilterCount,
}: TherapistFilterDialogProps) {
  const [localFilters, setLocalFilters] = useState<TherapistActivityFilters>(filters)

  useEffect(() => {
    setLocalFilters(filters)
  }, [filters, isOpen])

  function handleApply() {
    onApply(localFilters)
    onClose()
  }

  function handleClear() {
    onClear()
    onClose()
  }

  return (
    <DialogForm open={isOpen} onClose={onClose} title="Filtros" className="max-w-sm">
      <div className="space-y-4">
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-[--text-secondary]">Categoría</label>
          <FormSelect
            value={localFilters.categoryId || '__all__'}
            onValueChange={(v) =>
              setLocalFilters((prev) => ({
                ...prev,
                categoryId: v === '__all__' ? '' : v,
              }))
            }
          >
            <FormSelectTrigger>
              <FormSelectValue placeholder="Todas las categorías" />
            </FormSelectTrigger>
            <FormSelectContent>
              {CATEGORY_OPTIONS.map((opt) => (
                <FormSelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </FormSelectItem>
              ))}
            </FormSelectContent>
          </FormSelect>
        </div>

        <div className="space-y-1.5">
          <label className="text-sm font-medium text-[--text-secondary]">
            Estado de progreso
          </label>
          <FormSelect
            value={localFilters.progressStatus || '__all__'}
            onValueChange={(v) =>
              setLocalFilters((prev) => ({
                ...prev,
                progressStatus: (v === '__all__'
                  ? ''
                  : v) as TherapistActivityFilters['progressStatus'],
              }))
            }
          >
            <FormSelectTrigger>
              <FormSelectValue placeholder="Todos los estados" />
            </FormSelectTrigger>
            <FormSelectContent>
              {PROGRESS_OPTIONS.map((opt) => (
                <FormSelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </FormSelectItem>
              ))}
            </FormSelectContent>
          </FormSelect>
        </div>

        <div className="flex gap-2 mt-6">
          {activeFilterCount > 0 && (
            <Button variant="ghost" className="flex-1 rounded-xl" onClick={handleClear}>
              Limpiar filtros
            </Button>
          )}
          <Button className="flex-1 rounded-xl" onClick={handleApply}>
            Aplicar filtros
          </Button>
        </div>
      </div>
    </DialogForm>
  )
}
