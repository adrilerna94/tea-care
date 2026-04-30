'use client'

import { SearchBar } from '@/components/ui/search-bar'
import {
  FormSelect,
  FormSelectContent,
  FormSelectItem,
  FormSelectTrigger,
  FormSelectValue,
} from '@/components/ui/select'
import type { RoleFilterOption, UserStatusFilter } from '../types'

type UsersFiltersProps = {
  search: string
  role: string
  status: UserStatusFilter
  roleOptions: RoleFilterOption[]
  onSearchChange: (value: string) => void
  onRoleChange: (value: string) => void
  onStatusChange: (value: UserStatusFilter) => void
}

export default function UsersFilters({
  search,
  role,
  status,
  roleOptions,
  onSearchChange,
  onRoleChange,
  onStatusChange,
}: UsersFiltersProps) {
  return (
    <div className="mb-6 min-w-0 max-w-full rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex min-w-0 flex-col gap-3">
        <SearchBar
          searchQuery={search}
          onSearchChange={onSearchChange}
          placeholder="Buscar usuarios..."
        />

        <div className="grid min-w-0 grid-cols-2 gap-3">
          <div className="relative min-w-0 max-w-full">
            <FormSelect value={role} onValueChange={onRoleChange}>
              <FormSelectTrigger aria-label="Filtrar por rol">
                <FormSelectValue />
              </FormSelectTrigger>
              <FormSelectContent>
                {roleOptions.map(({ value, label }) => (
                  <FormSelectItem key={value} value={value}>
                    {label}
                  </FormSelectItem>
                ))}
              </FormSelectContent>
            </FormSelect>
          </div>

          <div className="relative min-w-0 max-w-full">
            <FormSelect
              value={status}
              onValueChange={(v) => onStatusChange(v as UserStatusFilter)}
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
    </div>
  )
}
