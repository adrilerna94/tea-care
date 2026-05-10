'use client'

import { ClipboardList, SlidersHorizontal, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CarerSearchBar } from './carer-search-bar'
import { CarerAssignButton } from './carer-assign-button'

export interface CarerToolbarProps {
  searchValue: string
  onSearchChange: (value: string) => void
  onlyFavorites: boolean
  onToggleFavorites: () => void
  activeFilterCount: number
  onOpenFilters: () => void
  onRegister: () => void
  onOpenAssign: () => void
}

export function CarerToolbar({
  searchValue,
  onSearchChange,
  onlyFavorites,
  onToggleFavorites,
  activeFilterCount,
  onOpenFilters,
  onRegister,
  onOpenAssign,
}: CarerToolbarProps) {
  return (
    <header className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Actividades</h1>
        <p className="text-sm text-slate-500">Progreso terapéutico de Alejandro</p>
      </div>

      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex-1 md:max-w-md">
          <CarerSearchBar value={searchValue} onChange={onSearchChange} />
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenFilters}
            className="relative inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
          >
            <SlidersHorizontal className="h-4 w-4" strokeWidth={2} aria-hidden />
            Filtros
            {activeFilterCount > 0 && (
              <span className="ml-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-slate-900 px-1.5 text-[10px] font-semibold text-white">
                {activeFilterCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onToggleFavorites}
            aria-pressed={onlyFavorites}
            aria-label={
              onlyFavorites ? 'Mostrar todas las actividades' : 'Mostrar solo favoritos'
            }
            className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm font-medium transition ${
              onlyFavorites
                ? 'border-amber-300 bg-amber-50 text-amber-700 hover:bg-amber-100'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Star
              className={`h-4 w-4 ${onlyFavorites ? 'fill-amber-400' : ''}`}
              strokeWidth={2}
              aria-hidden
            />
            <span className="hidden sm:inline">Favoritos</span>
          </button>

          <Button
            type="button"
            onClick={onRegister}
            className="hidden md:inline-flex md:items-center md:gap-2"
          >
            <ClipboardList className="h-4 w-4" strokeWidth={2} aria-hidden />
            Registrar actividad
          </Button>

          <CarerAssignButton onClick={onOpenAssign} />
        </div>
      </div>
    </header>
  )
}
