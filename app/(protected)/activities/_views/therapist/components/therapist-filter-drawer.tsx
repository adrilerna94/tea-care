'use client'

import { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import {
  FormSelect,
  FormSelectTrigger,
  FormSelectValue,
  FormSelectContent,
  FormSelectItem,
} from '@/components/ui/select'
import type { TherapistActivityFilters } from '../../../types'

interface TherapistFilterDrawerProps {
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

export function TherapistFilterDrawer({
  isOpen,
  onClose,
  filters,
  onApply,
  onClear,
  activeFilterCount,
}: TherapistFilterDrawerProps) {
  const [localFilters, setLocalFilters] = useState<TherapistActivityFilters>(filters)
  const touchStartY = useRef<number>(0)

  useEffect(() => {
    setLocalFilters(filters)
  }, [filters, isOpen])

  useEffect(() => {
    if (!isOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [isOpen])

  function handleTouchStart(e: React.TouchEvent) {
    touchStartY.current = e.touches[0].clientY
  }

  function handleTouchMove(e: React.TouchEvent) {
    const delta = e.touches[0].clientY - touchStartY.current
    if (delta > 100) onClose()
  }

  function handleApply() {
    onApply(localFilters)
    onClose()
  }

  function handleClear() {
    onClear()
    onClose()
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/20 z-30 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
        aria-hidden
      />

      {/* Drawer */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Filtros"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        className={`fixed inset-x-0 bottom-0 z-40 bg-[--bg-white] rounded-t-[1.75rem] overflow-y-auto shadow-[--shadow-xl] transition-transform duration-300 ${
          isOpen ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        {/* Pill handle */}
        <div className="w-10 h-1 bg-slate-200 rounded-full mx-auto mt-3 mb-4" />

        <div className="px-5 pb-6">
          <h2 className="text-base font-semibold text-[--text-primary] mb-4">Filtros</h2>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-[--text-secondary]">
                Categoría
              </label>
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
                <Button
                  variant="ghost"
                  className="flex-1 rounded-xl"
                  onClick={handleClear}
                >
                  Limpiar filtros
                </Button>
              )}
              <Button className="flex-1 rounded-xl" onClick={handleApply}>
                Aplicar filtros
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
