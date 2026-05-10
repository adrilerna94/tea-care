'use client'

import { SearchBar } from '@/components/ui/search-bar'
import {
  FormSelect,
  FormSelectContent,
  FormSelectItem,
  FormSelectTrigger,
  FormSelectValue,
} from '@/components/ui/select'

type FilterOption = { value: string; label: string }

type ActivitiesFiltersProps = {
  search: string
  category: string
  duration: string
  categoryOptions: FilterOption[]
  durationOptions: FilterOption[]
  onSearchChange: (value: string) => void
  onCategoryChange: (value: string) => void
  onDurationChange: (value: string) => void
}

// Radix Select forbids value="", so we use a sentinel for the "all" option.
const ALL = '__all__'
const toSelect = (v: string) => (v === '' ? ALL : v)
const fromSelect = (v: string) => (v === ALL ? '' : v)
const itemValue = (v: string) => (v === '' ? ALL : v)

export default function ActivitiesFilters({
  search,
  category,
  duration,
  categoryOptions,
  durationOptions,
  onSearchChange,
  onCategoryChange,
  onDurationChange,
}: ActivitiesFiltersProps) {
  return (
    <div className="min-w-0 max-w-full rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex min-w-0 flex-col gap-3">
        <SearchBar
          searchQuery={search}
          onSearchChange={onSearchChange}
          placeholder="Buscar actividades..."
        />
        <div className="grid min-w-0 grid-cols-2 gap-3">
          <div className="relative min-w-0 max-w-full">
            <FormSelect
              value={toSelect(category)}
              onValueChange={(v) => onCategoryChange(fromSelect(v))}
            >
              <FormSelectTrigger aria-label="Filtrar por categoría">
                <FormSelectValue />
              </FormSelectTrigger>
              <FormSelectContent>
                {categoryOptions.map(({ value, label }) => (
                  <FormSelectItem key={itemValue(value)} value={itemValue(value)}>
                    {label}
                  </FormSelectItem>
                ))}
              </FormSelectContent>
            </FormSelect>
          </div>

          <div className="relative min-w-0 max-w-full">
            <FormSelect
              value={toSelect(duration)}
              onValueChange={(v) => onDurationChange(fromSelect(v))}
            >
              <FormSelectTrigger aria-label="Filtrar por duración">
                <FormSelectValue />
              </FormSelectTrigger>
              <FormSelectContent>
                {durationOptions.map(({ value, label }) => (
                  <FormSelectItem key={itemValue(value)} value={itemValue(value)}>
                    {label}
                  </FormSelectItem>
                ))}
              </FormSelectContent>
            </FormSelect>
          </div>
        </div>
      </div>
    </div>
  )
}
