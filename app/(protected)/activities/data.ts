import 'server-only'

import { apiFetch } from '@/server/bff/api-client'
import type { ApiResponse } from './types'
import type { CarerActivity } from './_shared/types'

export async function getCarerActivities(carerId: string): Promise<CarerActivity[]> {
  const res = await apiFetch(
    `/careractivitiesview/${encodeURIComponent(carerId)}/activities`,
    { method: 'GET', redirectOnForbidden: true, cache: 'no-store' },
  )
  const body = (await res.json()) as ApiResponse<CarerActivity[]>
  if (!res.ok || !body.success) throw new Error(body.message ?? `API error ${res.status}`)
  return body.data ?? []
}

