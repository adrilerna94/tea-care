'use client'

import { useState } from 'react'
import { Filter, Search, SlidersHorizontal, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { DrawerForm } from '@/components/ui/drawer-form'
import {
  FormSelect,
  FormSelectContent,
  FormSelectItem,
  FormSelectTrigger,
  FormSelectValue,
} from '@/components/ui/select'
import { useMediaQuery } from '@/hooks/use-media-query'
import { CATEGORY_OPTIONS, DIFFICULTY_OPTIONS } from '../constants'
import type { ActivityCategory, ActivityDifficulty, ActivityFilters } from '../types'

type ActivitiesFiltersProps = {
  filters: ActivityFilters
  activeCount: number
  onSearchChange: (value: string) => void
  onCategoryChange: (value: ActivityCategory | 'all') => void
  onDifficultyChange: (value: ActivityDifficulty | 'all') => void
  onFavoritesOnlyChange: (value: boolean) => void
  onReset: () => void
}

export function ActivitiesFilters(props: ActivitiesFiltersProps) {
  const isDesktop = useMediaQuery('(min-width: 768px)')

  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-center">
      <label className="relative min-w-0 flex-1">
        <span className="sr-only">Buscar actividades</span>
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <Input
          value={props.filters.search}
          onChange={(event) => props.onSearchChange(event.target.value)}
          placeholder="Buscar por título, objetivo o material"
          className="pl-9"
        />
      </label>

      {isDesktop ? (
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="ghost" className="gap-2">
              <SlidersHorizontal className="h-4 w-4" aria-hidden />
              Filtros
              {props.activeCount > 0 && (
                <span className="rounded-full bg-slate-900 px-2 py-0.5 text-xs text-white">
                  {props.activeCount}
                </span>
              )}
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Filtros</DialogTitle>
              <DialogDescription>
                Acota el listado de actividades terapéuticas.
              </DialogDescription>
            </DialogHeader>
            <FiltersBody {...props} />
          </DialogContent>
        </Dialog>
      ) : (
        <MobileFilters {...props} />
      )}

      {props.activeCount > 0 && (
        <Button variant="pill" onClick={props.onReset} className="gap-2">
          <X className="h-4 w-4" aria-hidden />
          Limpiar
        </Button>
      )}
    </div>
  )
}

function MobileFilters(props: ActivitiesFiltersProps) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button variant="ghost" onClick={() => setOpen(true)} className="gap-2">
        <Filter className="h-4 w-4" aria-hidden />
        Filtros
        {props.activeCount > 0 && (
          <span className="rounded-full bg-slate-900 px-2 py-0.5 text-xs text-white">
            {props.activeCount}
          </span>
        )}
      </Button>
      <DrawerForm
        open={open}
        onClose={() => setOpen(false)}
        title="Filtros"
        description="Acota el listado de actividades."
      >
        <FiltersBody {...props} />
      </DrawerForm>
    </>
  )
}

function FiltersBody({
  filters,
  onCategoryChange,
  onDifficultyChange,
  onFavoritesOnlyChange,
  onReset,
}: ActivitiesFiltersProps) {
  return (
    <div className="space-y-4">
      <div>
        <label className="mb-1.5 block text-sm font-semibold text-slate-700">
          Categoría
        </label>
        <FormSelect
          value={filters.category}
          onValueChange={(value) => onCategoryChange(value as ActivityCategory | 'all')}
        >
          <FormSelectTrigger>
            <FormSelectValue />
          </FormSelectTrigger>
          <FormSelectContent>
            <FormSelectItem value="all">Todas</FormSelectItem>
            {CATEGORY_OPTIONS.map((category) => (
              <FormSelectItem key={category} value={category}>
                {category}
              </FormSelectItem>
            ))}
          </FormSelectContent>
        </FormSelect>
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-semibold text-slate-700">
          Dificultad
        </label>
        <FormSelect
          value={filters.difficulty}
          onValueChange={(value) =>
            onDifficultyChange(value as ActivityDifficulty | 'all')
          }
        >
          <FormSelectTrigger>
            <FormSelectValue />
          </FormSelectTrigger>
          <FormSelectContent>
            <FormSelectItem value="all">Todas</FormSelectItem>
            {DIFFICULTY_OPTIONS.map((difficulty) => (
              <FormSelectItem key={difficulty} value={difficulty}>
                {difficulty}
              </FormSelectItem>
            ))}
          </FormSelectContent>
        </FormSelect>
      </div>

      <label className="flex items-center gap-3 rounded-lg border border-slate-200 p-3 text-sm font-medium text-slate-700">
        <Checkbox
          checked={filters.favoritesOnly}
          onCheckedChange={(value) => onFavoritesOnlyChange(value === true)}
        />
        Solo favoritas
      </label>

      <Button type="button" variant="ghost" onClick={onReset} className="w-full">
        Resetear filtros
      </Button>
    </div>
  )
}
