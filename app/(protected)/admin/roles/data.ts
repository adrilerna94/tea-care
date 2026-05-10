import 'server-only'

import { apiFetch } from '@/server/bff/api-client'
import { mapRoleAdminResponseToRole } from './mappers'
import type { Role, RoleAdminResponse } from './types'

export type { Role } from './types'

export async function getRoles(): Promise<Role[]> {
  const res = await apiFetch('/roles?adminView=true', {
    method: 'GET',
    redirectOnForbidden: true,
  })
  if (!res.ok) return []
  const data = (await res.json()) as RoleAdminResponse[]
  return data.map(mapRoleAdminResponseToRole)
}
