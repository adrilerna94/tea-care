'use client'

import { useCallback, useDeferredValue, useMemo, useState } from 'react'
import { SearchX, Shield } from 'lucide-react'
import type { Role, RoleStatusFilter } from '../types'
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

function filterRoles(roles: Role[], search: string, status: RoleStatusFilter): Role[] {
  const q = search.trim().toLowerCase()

  return roles.filter((r) => {
    if (q) {
      const haystack = `${r.name} ${r.description}`.toLowerCase()
      if (!haystack.includes(q)) return false
    }

    if (status === 'all') return true
    if (status === 'active') return r.isActive
    if (status === 'inactive') return !r.isActive
    return false
  })
}

export default function RolesAdminSection({
  initialRoles,
  onEditRole,
  onDeleteRole,
  onCreateRole,
}: RolesAdminSectionProps) {
  const [search, setSearch] = useState('')
  const deferredSearch = useDeferredValue(search)
  const [status, setStatus] = useState<RoleStatusFilter>('all')

  const filteredRoles = useMemo(
    () => filterRoles(initialRoles, deferredSearch, status),
    [initialRoles, deferredSearch, status],
  )

  const hasFilters = search !== '' || status !== 'all'

  const onSearchChange = useCallback((value: string) => setSearch(value), [])
  const onStatusChange = useCallback((value: RoleStatusFilter) => setStatus(value), [])

  const resetFilters = useCallback(() => {
    setSearch('')
    setStatus('all')
  }, [])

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

      <RolesFilters
        search={search}
        status={status}
        onSearchChange={onSearchChange}
        onStatusChange={onStatusChange}
      />

      {listContent}
    </div>
  )
}
