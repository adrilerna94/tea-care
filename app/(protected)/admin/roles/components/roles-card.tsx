'use client'

import { Users, FileText, Clock } from 'lucide-react'
import { Card, CardHeader, CardBody, CardField } from '@/components/ui/card'
import { EditButton } from '@/components/ui/edit-button'
import { DeleteButton } from '@/components/ui/delete-button'
import { getRoleDisplayName, type Role } from '../types'

interface RolesCardProps {
  role: Role
  onEditRole?: (id: string) => void
  onDeleteRole?: (role: Role) => void
}

export default function RolesCard({ role, onEditRole, onDeleteRole }: RolesCardProps) {
  return (
    <Card>
      <CardHeader
        title={getRoleDisplayName(role)}
        actions={
          <>
            <EditButton
              size="md"
              ariaLabel="Editar rol"
              onClick={() => onEditRole?.(role.role_id)}
            />
            <DeleteButton
              size="md"
              ariaLabel="Borrar rol"
              onClick={() => onDeleteRole?.(role)}
            />
          </>
        }
      />
      <CardBody>
        <CardField icon={FileText} label="Descripción" value={role.description || '—'} />
        <CardField icon={Users} label="Usuarios asignados" value={role.usersCount} />
        <CardField
          icon={Clock}
          label="Última Actualización"
          value={new Date(role.updatedAt).toLocaleDateString('es-ES', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
          })}
        />
      </CardBody>
    </Card>
  )
}
