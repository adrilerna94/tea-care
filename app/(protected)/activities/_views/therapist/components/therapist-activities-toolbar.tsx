'use client'

import React, { memo } from 'react'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/components/ui/button'

interface TherapistActivitiesToolbarProps {
  totalVisible: number
  totalAll: number
  searchValue: string
  onSearchChange: (v: string) => void
  activeFilterCount: number
  onOpenFilters: () => void
}

const TherapistSearchBar = memo(function TherapistSearchBar({
  value,
  onChange,
}: {
  value: string
  onChange: (v: string) => void
}) {
  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Escape') onChange('')
  }

  return (
    <div className="relative">
      <Search
        className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[--text-muted] pointer-events-none"
        aria-hidden
      />
      <Input
        type="search"
        placeholder="Buscar actividad..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        className="pl-9 rounded-xl h-9 text-sm w-full sm:w-64"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-[--text-muted] hover:text-[--text-secondary]"
          aria-label="Limpiar búsqueda"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  )
})

export function TherapistActivitiesToolbar({
  totalVisible,
  totalAll,
  searchValue,
  onSearchChange,
  activeFilterCount,
  onOpenFilters,
}: TherapistActivitiesToolbarProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-xl font-semibold text-[--text-primary]">Mis actividades</h1>
        <p className="text-sm text-[--text-muted]">
          {totalVisible} de {totalAll} actividades
        </p>
      </div>
      <div className="flex items-center gap-2">
        <TherapistSearchBar value={searchValue} onChange={onSearchChange} />
        <div className="relative">
          <Button
            variant="ghost"
            onClick={onOpenFilters}
            className="rounded-lg gap-1.5"
            aria-label="Abrir filtros"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span className="hidden sm:inline text-sm">Filtros</span>
          </Button>
          {activeFilterCount > 0 && (
            <span
              className={cn(
                'absolute -top-1 -right-1 flex items-center justify-center',
                'bg-[--btn-primary-bg] text-white text-[10px] font-semibold rounded-full px-1.5 min-w-[18px] h-[18px] leading-none',
              )}
            >
              {activeFilterCount}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
