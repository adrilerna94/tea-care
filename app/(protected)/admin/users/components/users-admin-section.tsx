'use client'

import { useCallback, useDeferredValue, useMemo, useState } from 'react'
import { SearchX, Users } from 'lucide-react'
import {
  normalizeApiRoleToFilter,
  type User,
  type UserRoleFilter,
  type UserStatusFilter,
} from '../types'
import { EmptyState } from '@/components/ui/empty-state'
import { Button } from '@/components/ui/button'
import UsersFilters from './users-filters'
import UsersTable from './users-table'
import UsersCardList from './users-card-list'

type UsersAdminSectionProps = {
  initialUsers: User[]
  onEditUser?: (id: string) => void
  onDeleteUser?: (user: User) => void
  onCreateUser?: () => void
}

function filterUsers(
  users: User[],
  search: string,
  role: UserRoleFilter,
  status: UserStatusFilter,
): User[] {
  const q = search.trim().toLowerCase()

  return users.filter((u) => {
    if (q) {
      const ext = u.extended
      const namePart = ext ? `${ext.firstName} ${ext.lastName}`.trim() : ''
      const haystack = `${namePart} ${u.email} ${u.userName} ${u.role}`.toLowerCase()
      if (!haystack.includes(q)) return false
    }

    if (role !== 'all') {
      const mapped = normalizeApiRoleToFilter(u.role)
      if (mapped !== role) return false
    }

    if (status === 'all') return true
    if (status === 'active') return u.isActive
    if (status === 'inactive') return !u.isActive
    return false
  })
}

export default function UsersAdminSection({
  initialUsers,
  onEditUser,
  onDeleteUser,
  onCreateUser,
}: UsersAdminSectionProps) {
  const [search, setSearch] = useState('')
  const deferredSearch = useDeferredValue(search)

  const [role, setRole] = useState<UserRoleFilter>('all')
  const [status, setStatus] = useState<UserStatusFilter>('all')

  const filteredUsers = useMemo(
    () => filterUsers(initialUsers, deferredSearch, role, status),
    [initialUsers, deferredSearch, role, status],
  )

  const hasFilters = search !== '' || role !== 'all' || status !== 'all'

  const onSearchChange = useCallback((value: string) => {
    setSearch(value)
  }, [])

  const onRoleChange = useCallback((value: UserRoleFilter) => {
    setRole(value)
  }, [])

  const onStatusChange = useCallback((value: UserStatusFilter) => {
    setStatus(value)
  }, [])

  const resetFilters = useCallback(() => {
    setSearch('')
    setRole('all')
    setStatus('all')
  }, [])

  const filters = (
    <UsersFilters
      search={search}
      role={role}
      status={status}
      onSearchChange={onSearchChange}
      onRoleChange={onRoleChange}
      onStatusChange={onStatusChange}
    />
  )

  if (filteredUsers.length === 0 && hasFilters) {
    return (
      <div className="min-w-0 max-w-full">
        {filters}
        <EmptyState
          icon={<SearchX className="h-10 w-10 text-slate-400" strokeWidth={1.5} />}
          title="No se encontraron usuarios"
          description="No hay resultados que coincidan con los filtros aplicados. Prueba a ajustar la búsqueda."
          primaryAction={
            <Button variant="ghost" onClick={resetFilters}>
              Resetear búsqueda
            </Button>
          }
        />
      </div>
    )
  }

  if (filteredUsers.length === 0) {
    return (
      <div className="min-w-0 max-w-full">
        {filters}
        <EmptyState
          icon={<Users className="h-10 w-10 text-slate-400" strokeWidth={1.5} />}
          title="Aún no hay usuarios"
          description="Empieza creando un usuario para poder gestionarlos desde esta sección."
          primaryAction={
            onCreateUser ? (
              <Button onClick={onCreateUser}>Crear usuario</Button>
            ) : undefined
          }
        />
      </div>
    )
  }

  return (
    <div className="min-w-0 max-w-full">
      {filters}
      {/* Visible de xs hasta xl */}
      <div className="2xl:hidden">
        <UsersCardList
          users={filteredUsers}
          onEditUser={onEditUser}
          onDeleteUser={onDeleteUser}
        />
      </div>

      {/* Visible solo desde 2xl */}
      <div className="hidden 2xl:block">
        <UsersTable
          users={filteredUsers}
          onEditUser={onEditUser}
          onDeleteUser={onDeleteUser}
        />
      </div>
    </div>
  )
}
