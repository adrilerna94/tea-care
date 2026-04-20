import type { Role } from './types'
import type { CreateRoleFormValues } from './schemas/create-role-schema'

export function roleToFormValues(role: Role): CreateRoleFormValues {
  return {
    name: role.name,
    description: role.description,
    isActive: role.isActive,
  }
}
