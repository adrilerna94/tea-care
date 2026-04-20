'use client'

import RolesCard from './roles-card'
import type { Role } from '../types'

interface RolesCardListProps {
  roles: Role[]
  onEditRole?: (id: string) => void
  onDeleteRole?: (role: Role) => void
}

export default function RolesCardList({
  roles,
  onEditRole,
  onDeleteRole,
}: RolesCardListProps) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {roles.map((role) => (
        <RolesCard
          key={role.role_id}
          role={role}
          onEditRole={onEditRole}
          onDeleteRole={onDeleteRole}
        />
      ))}
    </div>
  )
}
