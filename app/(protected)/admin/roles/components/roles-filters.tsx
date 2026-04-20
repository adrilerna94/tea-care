'use client'

import { SearchBar } from '@/components/ui/search-bar'
import {
  FormSelect,
  FormSelectContent,
  FormSelectItem,
  FormSelectTrigger,
  FormSelectValue,
} from '@/components/ui/select'
import type { RoleStatusFilter } from '../types'

type RolesFiltersProps = {
  search: string
  status: RoleStatusFilter
  onSearchChange: (value: string) => void
  onStatusChange: (value: RoleStatusFilter) => void
}

export default function RolesFilters({
  search,
  status,
  onSearchChange,
  onStatusChange,
}: RolesFiltersProps) {
  return (
    <div className="mb-6 min-w-0 max-w-full rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex min-w-0 flex-col gap-3">
        <SearchBar
          searchQuery={search}
          onSearchChange={onSearchChange}
          placeholder="Buscar roles..."
        />

        <div className="relative min-w-0 max-w-full sm:max-w-[200px]">
          <FormSelect
            value={status}
            onValueChange={(v) => onStatusChange(v as RoleStatusFilter)}
          >
            <FormSelectTrigger aria-label="Filtrar por estado">
              <FormSelectValue />
            </FormSelectTrigger>
            <FormSelectContent>
              <FormSelectItem value="all">Todos los estados</FormSelectItem>
              <FormSelectItem value="active">Activo</FormSelectItem>
              <FormSelectItem value="inactive">Inactivo</FormSelectItem>
            </FormSelectContent>
          </FormSelect>
        </div>
      </div>
    </div>
  )
}
