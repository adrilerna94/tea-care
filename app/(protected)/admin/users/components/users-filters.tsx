'use client'

import { formFieldControlClass } from '@/components/ui/form-field-classes'
import {
  FormSelect,
  FormSelectContent,
  FormSelectItem,
  FormSelectTrigger,
  FormSelectValue,
} from '@/components/ui/select'
import type { UserRoleFilter, UserStatusFilter } from '../types'

type UsersFiltersProps = {
  search: string
  role: UserRoleFilter
  status: UserStatusFilter
  onSearchChange: (value: string) => void
  onRoleChange: (value: UserRoleFilter) => void
  onStatusChange: (value: UserStatusFilter) => void
}

export default function UsersFilters({
  search,
  role,
  status,
  onSearchChange,
  onRoleChange,
  onStatusChange,
}: UsersFiltersProps) {
  return (
    <div className="mb-6 min-w-0 max-w-full rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex min-w-0 flex-col gap-3">
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Buscar usuarios..."
          className={formFieldControlClass}
        />

        <div className="grid min-w-0 grid-cols-2 gap-3">
          <div className="relative min-w-0 max-w-full">
            <FormSelect
              value={role}
              onValueChange={(v) => onRoleChange(v as UserRoleFilter)}
            >
              <FormSelectTrigger aria-label="Filtrar por rol">
                <FormSelectValue />
              </FormSelectTrigger>
              <FormSelectContent>
                <FormSelectItem value="all">Todos los roles</FormSelectItem>
                <FormSelectItem value="admin">Admin</FormSelectItem>
                <FormSelectItem value="therapist">Terapeuta</FormSelectItem>
                <FormSelectItem value="caregiver">Cuidador</FormSelectItem>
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
