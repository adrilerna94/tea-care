import 'server-only'

import { mockRoles } from './constants'
import type { Role } from './types'

export type { Role } from './types'

export async function getRoles(): Promise<Role[]> {
  return Promise.resolve([...mockRoles])
}

export async function getRoleById(roleId: string): Promise<Role | null> {
  return Promise.resolve(mockRoles.find((r) => r.role_id === roleId) ?? null)
}
