import 'server-only'

import { apiFetch } from '@/server/bff/api-client'
import type { User } from './types'

export type { User } from './types'

export async function getUsers(): Promise<User[]> {
  const res = await apiFetch('/user/getUsers', {
    method: 'GET',
    redirectOnForbidden: true,
  })
  if (!res.ok) {
    return []
  }
  return res.json() as Promise<User[]>
}

/** Detalle admin: `GET /api/v1/User/{id}` (misma forma que `UserListResponse`). */
export async function getUserById(id: string): Promise<User | null> {
  const path = `/user/${encodeURIComponent(id)}`
  const res = await apiFetch(path, {
    method: 'GET',
    redirectOnForbidden: true,
  })
  if (!res.ok) {
    return null
  }
  return res.json() as Promise<User>
}
