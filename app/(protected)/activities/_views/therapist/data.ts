import 'server-only'

import { apiFetch } from '@/server/bff/api-client'
import type { ApiResponse, TherapistActivityView, CarerWithChildren } from '../../types'

async function fetchTherapistJson<T>(path: string): Promise<T> {
  const res = await apiFetch(path, { method: 'GET', redirectOnForbidden: true })
  const body = (await res.json()) as ApiResponse<T>
  if (!res.ok || !body.success) {
    throw new Error(body.message ?? `API error ${res.status}`)
  }
  if (body.data == null) throw new Error('Respuesta vacía del servidor')
  return body.data
}

export async function getTherapistActivities(): Promise<TherapistActivityView[]> {
  return fetchTherapistJson<TherapistActivityView[]>(
    '/useractivities/therapist/activities',
  )
}

export async function getTherapistCarersWithChildren(): Promise<CarerWithChildren[]> {
  return fetchTherapistJson<CarerWithChildren[]>(
    '/useractivities/therapist/carers-with-children',
  )
}
