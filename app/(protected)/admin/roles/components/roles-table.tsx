'use client'

import { Table, type ColumnDef } from '@/components/ui/table'
import { EditButton } from '@/components/ui/edit-button'
import { DeleteButton } from '@/components/ui/delete-button'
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
    width: '38%',
    render: (role) => (
      <span className="block truncate text-slate-600" title={role.description ?? ''}>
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
    key: 'updatedAt',
    header: 'Última Actualización',
    width: '14%',
    render: (role) => (
      <span className="block text-slate-600">
        {new Date(role.updatedAt).toLocaleDateString('es-ES', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        })}
      </span>
    ),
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
