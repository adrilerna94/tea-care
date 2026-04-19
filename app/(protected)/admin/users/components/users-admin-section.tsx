'use client'

import { useCallback, useDeferredValue, useMemo, useState } from 'react'
import {
  normalizeApiRoleToFilter,
  type User,
  type UserRoleFilter,
  type UserStatusFilter,
} from '../types'
import UsersFilters from './users-filters'
import UsersTable from './users-table'
import UsersCardList from './users-card-list'

type UsersAdminSectionProps = {
  initialUsers: User[]
  onEditUser?: (id: string) => void
  onDeleteUser?: (user: User) => void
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
}: UsersAdminSectionProps) {
  const [search, setSearch] = useState('')
  const deferredSearch = useDeferredValue(search)

  const [role, setRole] = useState<UserRoleFilter>('all')
  const [status, setStatus] = useState<UserStatusFilter>('all')

  const filteredUsers = useMemo(
    () => filterUsers(initialUsers, deferredSearch, role, status),
    [initialUsers, deferredSearch, role, status],
  )

  const onSearchChange = useCallback((value: string) => {
    setSearch(value)
  }, [])

  const onRoleChange = useCallback((value: UserRoleFilter) => {
    setRole(value)
  }, [])

  const onStatusChange = useCallback((value: UserStatusFilter) => {
    setStatus(value)
  }, [])

  return (
    <div className="min-w-0 max-w-full">
      <UsersFilters
        search={search}
        role={role}
        status={status}
        onSearchChange={onSearchChange}
        onRoleChange={onRoleChange}
        onStatusChange={onStatusChange}
      />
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
