'use client'

import { Mail, User as UserIcon } from 'lucide-react'
import { Card, CardHeader, CardBody, CardField, CardFooter } from '@/components/ui/card'
import { EditButton } from '@/components/ui/edit-button'
import { DeleteButton } from '@/components/ui/delete-button'
import UserStatusBadge from './user-status-badge'
import { getUserDisplayName, type User } from '../types'
import { formatRoleLabel } from '../utils/format-role-label'

interface UsersCardProps {
  user: User
  onEditUser?: (id: string) => void
  onDeleteUser?: (user: User) => void
}

export default function UsersCard({ user, onEditUser, onDeleteUser }: UsersCardProps) {
  return (
    <Card>
      <CardHeader
        title={getUserDisplayName(user)}
        actions={
          <>
            <EditButton
              size="md"
              ariaLabel="Editar usuario"
              onClick={() => onEditUser?.(user.id)}
            />
            <DeleteButton
              size="md"
              ariaLabel="Borrar usuario"
              onClick={() => onDeleteUser?.(user)}
            />
          </>
        }
      />
      <CardBody>
        <CardField
          icon={UserIcon}
          label="Nombre de usuario"
          value={user.userName || '—'}
        />
        <CardField icon={Mail} label="Correo" value={user.email} />
      </CardBody>
      <CardFooter>
        <p className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-0.5 text-sm">
          <span className="shrink-0 text-[0.6875rem] font-semibold uppercase tracking-[0.06em] text-slate-400">
            Rol
          </span>
          <span className="min-w-0 font-medium text-slate-800">
            {formatRoleLabel(user.role)}
          </span>
        </p>
        <UserStatusBadge status={user.isActive ? 'active' : 'inactive'} />
      </CardFooter>
    </Card>
  )
}
