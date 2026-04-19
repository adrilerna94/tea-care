'use client'

import { Table, type ColumnDef } from '@/components/ui/table'
import { EditButton } from '@/components/ui/edit-button'
import { DeleteButton } from '@/components/ui/delete-button'
import UserStatusBadge from './user-status-badge'
import { getUserDisplayName, type User } from '../types'
import { formatRoleLabel } from '../utils/format-role-label'

export interface UsersTableProps {
  users: User[]
  onEditUser?: (id: string) => void
  onDeleteUser?: (user: User) => void
}

const columns: ColumnDef<User>[] = [
  {
    key: 'name',
    header: 'Nombre',
    width: '19%',
    render: (user) => {
      const displayName = getUserDisplayName(user)
      return (
        <span className="block truncate font-medium text-slate-900" title={displayName}>
          {displayName}
        </span>
      )
    },
  },
  {
    key: 'userName',
    header: 'Nombre de usuario',
    headerShort: 'Usuario',
    width: '12%',
    render: (user) => (
      <span className="block truncate" title={user.userName}>
        {user.userName}
      </span>
    ),
  },
  {
    key: 'email',
    header: 'Email',
    width: '30%',
    render: (user) => (
      <span className="block truncate" title={user.email}>
        {user.email}
      </span>
    ),
  },
  {
    key: 'role',
    header: 'Rol',
    width: '11%',
    render: (user) => (
      <span className="block truncate">{formatRoleLabel(user.role)}</span>
    ),
  },
  {
    key: 'status',
    header: 'Estado',
    width: '11%',
    render: (user) => <UserStatusBadge status={user.isActive ? 'active' : 'inactive'} />,
  },
]

export default function UsersTable({ users, onEditUser, onDeleteUser }: UsersTableProps) {
  return (
    <Table
      data={users}
      columns={columns}
      actions={(user) => (
        <>
          <EditButton
            size="sm"
            ariaLabel="Editar usuario"
            onClick={() => onEditUser?.(user.id)}
          />
          <DeleteButton
            size="sm"
            ariaLabel="Borrar usuario"
            onClick={() => onDeleteUser?.(user)}
          />
        </>
      )}
      actionsColumnWidth="17%"
      emptyMessage="No hay usuarios"
    />
  )
}
