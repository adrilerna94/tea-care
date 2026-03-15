'use client'

import { useMemo, useState } from 'react'
import { mockUsers } from './data'
import UsersFilters from './components/users-filters'
import UsersHeader from './components/users-header'
import UsersTable from './components/users-table'
import type { UserRoleFilter, UserStatusFilter } from './types'

export default function AdminUsersPage() {
  const [search, setSearch] = useState('')
  const [role, setRole] = useState<UserRoleFilter>('all')
  const [status, setStatus] = useState<UserStatusFilter>('all')

  const filteredUsers = useMemo(() => {
    return mockUsers.filter((user) => {
      const matchesSearch =
        user.fullName.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase())

      const matchesRole = role === 'all' ? true : user.role === role
      const matchesStatus = status === 'all' ? true : user.status === status

      return matchesSearch && matchesRole && matchesStatus
    })
  }, [search, role, status])

  return (
    <section className="p-6">
      <UsersHeader />
      <UsersFilters
        search={search}
        role={role}
        status={status}
        onSearchChange={setSearch}
        onRoleChange={setRole}
        onStatusChange={setStatus}
      />

      <div className="mt-6">
        <UsersTable users={filteredUsers} />
      </div>
    </section>
  )
}
