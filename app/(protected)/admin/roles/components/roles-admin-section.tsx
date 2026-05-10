'use client'

import { useCallback, useDeferredValue, useMemo, useState } from 'react'
import { SearchX, Shield } from 'lucide-react'
import type { Role } from '../types'
import { EmptyState } from '@/components/ui/empty-state'
import { Button } from '@/components/ui/button'
import RolesFilters from './roles-filters'
import RolesStatList from './roles-stat-list'
import RolesTable from './roles-table'
import RolesCardList from './roles-card-list'

type RolesAdminSectionProps = {
  initialRoles: Role[]
  onEditRole?: (id: string) => void
  onDeleteRole?: (role: Role) => void
  onCreateRole?: () => void
}

function filterRoles(roles: Role[], search: string): Role[] {
  const q = search.trim().toLowerCase()
  if (!q) return roles
  return roles.filter((r) => `${r.name} ${r.description ?? ''}`.toLowerCase().includes(q))
}

export default function RolesAdminSection({
  initialRoles,
  onEditRole,
  onDeleteRole,
  onCreateRole,
}: RolesAdminSectionProps) {
  const [search, setSearch] = useState('')
  const deferredSearch = useDeferredValue(search)

  const filteredRoles = useMemo(
    () => filterRoles(initialRoles, deferredSearch),
    [initialRoles, deferredSearch],
  )

  const hasFilters = search !== ''

  const onSearchChange = useCallback((value: string) => setSearch(value), [])

  const resetFilters = useCallback(() => setSearch(''), [])

  const listContent =
    filteredRoles.length === 0 && hasFilters ? (
      <EmptyState
        icon={<SearchX className="h-10 w-10 text-slate-400" strokeWidth={1.5} />}
        title="No se encontraron roles"
        description="No hay resultados con los filtros aplicados. Prueba a ajustar la búsqueda."
        primaryAction={
          <Button variant="ghost" onClick={resetFilters}>
            Resetear búsqueda
          </Button>
        }
      />
    ) : filteredRoles.length === 0 ? (
      <EmptyState
        icon={<Shield className="h-10 w-10 text-slate-400" strokeWidth={1.5} />}
        title="No hay roles disponibles"
        description="Crea roles para definir permisos y gestionar el acceso dentro de la plataforma."
        primaryAction={
          onCreateRole ? <Button onClick={onCreateRole}>Crear rol</Button> : undefined
        }
      />
    ) : (
      <>
        <div className="2xl:hidden">
          <RolesCardList
            roles={filteredRoles}
            onEditRole={onEditRole}
            onDeleteRole={onDeleteRole}
          />
        </div>
        <div className="hidden 2xl:block">
          <RolesTable
            roles={filteredRoles}
            onEditRole={onEditRole}
            onDeleteRole={onDeleteRole}
          />
        </div>
      </>
    )

  return (
    <div className="min-w-0 max-w-full">
      <RolesStatList roles={initialRoles} />

      <RolesFilters search={search} onSearchChange={onSearchChange} />

      {listContent}
    </div>
  )
}
