'use client'

import { Table, type ColumnDef } from '@/components/ui/table'
import { EditButton } from '@/components/ui/edit-button'
import { DeleteButton } from '@/components/ui/delete-button'
import RolesStatusBadge from './roles-status-badge'
import { getRoleDisplayName, type Role } from '../types'

export interface RolesTableProps {
  roles: Role[]
  onEditRole?: (id: string) => void
  onDeleteRole?: (role: Role) => void
}

type RoleRow = Role & { id: string }

const columns: ColumnDef<RoleRow>[] = [
  {
    key: 'name',
    header: 'Nombre',
    width: '20%',
    render: (role) => {
      const name = getRoleDisplayName(role)
      return (
        <span className="block truncate font-medium text-slate-900" title={name}>
          {name}
        </span>
      )
    },
  },
  {
    key: 'description',
    header: 'Descripción',
    width: '40%',
    render: (role) => (
      <span className="block truncate text-slate-600" title={role.description}>
        {role.description || '—'}
      </span>
    ),
  },
  {
    key: 'usersCount',
    header: 'Usuarios',
    width: '12%',
    render: (role) => <span className="block text-slate-700">{role.usersCount}</span>,
  },
  {
    key: 'status',
    header: 'Estado',
    width: '12%',
    render: (role) => <RolesStatusBadge status={role.isActive ? 'active' : 'inactive'} />,
  },
]

export default function RolesTable({ roles, onEditRole, onDeleteRole }: RolesTableProps) {
  const rows: RoleRow[] = roles.map((r) => ({ ...r, id: r.role_id }))

  return (
    <Table
      data={rows}
      columns={columns}
      actions={(role) => (
        <>
          <EditButton
            size="sm"
            ariaLabel="Editar rol"
            onClick={() => onEditRole?.(role.role_id)}
          />
          <DeleteButton
            size="sm"
            ariaLabel="Borrar rol"
            onClick={() => onDeleteRole?.(role)}
          />
        </>
      )}
      actionsColumnWidth="16%"
    />
  )
}
