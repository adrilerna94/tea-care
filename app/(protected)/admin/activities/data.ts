import 'server-only'

import { apiFetch } from '@/server/bff/api-client'
import type { ActivityResponse, ActivityAdminView } from './types'

export async function getActivities(): Promise<ActivityResponse[]> {
  const res = await apiFetch('/activities', { method: 'GET', redirectOnForbidden: true })
  if (!res.ok) return []
  return res.json() as Promise<ActivityResponse[]>
}

export async function getAdminActivities(): Promise<ActivityAdminView[]> {
  const res = await apiFetch('/activities?adminView=true', {
    method: 'GET',
    redirectOnForbidden: true,
  })
  if (!res.ok) return []
  return res.json() as Promise<ActivityAdminView[]>
}

export async function getActivityById(id: string): Promise<ActivityResponse | null> {
  const res = await apiFetch(`/activities/${encodeURIComponent(id)}`, {
    method: 'GET',
    redirectOnForbidden: true,
  })
  if (!res.ok) return null
  return res.json() as Promise<ActivityResponse>
}
