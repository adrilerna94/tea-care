'use client'

import { Search, SlidersHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { CreateButton } from '@/components/ui/create-button'

interface CarersToolbarProps {
  searchValue: string
  onSearchChange: (v: string) => void
  activeFilterCount: number
  onOpenFilters: () => void
  onAssignCarer: () => void
}

export function CarersToolbar({
  searchValue,
  onSearchChange,
  activeFilterCount,
  onOpenFilters,
  onAssignCarer,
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
          onClick={onOpenFilters}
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

      {/* Assign: desktop primary button (md+) + mobile FAB (fixed bottom-right) */}
      <CreateButton onClick={onAssignCarer} label="Asignar cuidador" />
    </div>
  )
}
