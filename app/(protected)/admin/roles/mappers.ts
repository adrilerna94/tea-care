import 'server-only'

import type { Role, RoleAdminResponse } from './types'

export function mapRoleAdminResponseToRole(raw: RoleAdminResponse): Role {
  return {
    role_id: String(raw.roleId ?? raw.id),
    name: raw.name,
    description: raw.description ?? null,
    usersCount: raw.usersAssociatedCount,
    updatedAt: raw.dateUpdated ?? raw.dateCreated,
  }
}
