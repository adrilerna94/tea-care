'use client'

import { Plus, Search, SlidersHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

interface CarersToolbarProps {
  searchValue: string
  onSearchChange: (v: string) => void
  activeFilterCount: number
  onOpenFilters: () => void
  onOpenFiltersMobile: () => void
  onAssignCarer: () => void
  onCreateCarer: () => void
}

export function CarersToolbar({
  searchValue,
  onSearchChange,
  activeFilterCount,
  onOpenFilters,
  onOpenFiltersMobile,
  onAssignCarer,
  onCreateCarer,
}: CarersToolbarProps) {
  return (
    <div className="flex items-center gap-2">
      {/* Search — grows to fill remaining space; filter icon embedded on mobile */}
      <div className="relative flex-1">
        <Search
          className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[--text-muted]"
          aria-hidden
        />
        <Input
          type="search"
          placeholder="Buscar cuidador…"
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Escape') onSearchChange('')
          }}
          className="pl-9 pr-10 md:pr-4 w-full"
        />
        <button
          type="button"
          onClick={onOpenFiltersMobile}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-800 md:hidden"
          aria-label="Abrir filtros"
        >
          <SlidersHorizontal className="h-4 w-4" aria-hidden />
          {activeFilterCount > 0 && (
            <span className="absolute -top-1 -right-1 h-3.5 w-3.5 rounded-full bg-[--btn-primary-bg] text-[--btn-primary-fg] text-[9px] flex items-center justify-center font-bold">
              {activeFilterCount}
            </span>
          )}
        </button>
      </div>

      {/* Filters — desktop only */}
      <Button
        variant="ghost"
        className="relative px-3 py-1.5 text-sm text-slate-800 rounded-xl hidden md:inline-flex shrink-0"
        onClick={onOpenFilters}
      >
        <SlidersHorizontal className="h-4 w-4 mr-1.5" aria-hidden />
        Filtros
        {activeFilterCount > 0 && (
          <span className="absolute -top-1.5 -right-1.5 h-4 w-4 rounded-full bg-[--btn-primary-bg] text-[--btn-primary-fg] text-[10px] flex items-center justify-center font-bold">
            {activeFilterCount}
          </span>
        )}
      </Button>

      {/* Assign — desktop primary button */}
      <Button
        variant="primary"
        onClick={onAssignCarer}
        className="hidden shrink-0 md:inline-flex"
      >
        <Plus className="mr-2 h-4 w-4" strokeWidth={2.2} aria-hidden />
        Asignar cuidador
      </Button>

      {/* Assign — mobile FAB */}
      <button
        type="button"
        aria-label="Asignar cuidador"
        onClick={onCreateCarer}
        className="fixed bottom-[max(1.5rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] z-30 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-slate-800 bg-slate-900 text-white shadow-lg transition hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300 focus-visible:ring-offset-2 md:hidden"
      >
        <Plus className="h-7 w-7" strokeWidth={2.2} aria-hidden />
      </button>
    </div>
  )
}
