export interface RoleAdminResponse {
  id?: number       // GET /roles/{id}
  roleId?: number   // GET /roles?adminView=true
  name: string
  description?: string | null
  usersAssociatedCount: number
  dateCreated: string
  dateUpdated?: string | null
  createdByUsername?: string | null
  lastUpdatedByUsername?: string | null
}

export interface Role {
  role_id: string
  name: string
  description?: string | null
  usersCount: number
  updatedAt: string
}

export function getRoleDisplayName(role: Role): string {
  return role.name || role.role_id
}
