export type RoleStatus = 'active' | 'inactive'
export type RoleStatusFilter = RoleStatus | 'all'

export interface Role {
  role_id: string
  name: string
  description: string
  usersCount: number
  isActive: boolean
  updatedAt: string
}

export function getRoleDisplayName(role: Role): string {
  return role.name || role.role_id
}
