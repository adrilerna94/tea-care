import 'server-only'

import { apiFetch } from '@/server/bff/api-client'
import type { ApiResponse, TherapistActivityView, CarerWithChildren, ChildOption } from '../../types'

interface RawChild {
  id: string
  firstName: string
  lastName: string
  birthDate?: string | null
}

interface RawCarerBase {
  carerId: string
  carerFullName: string
  carerEmail: string
  isRelationshipActive: boolean
}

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
  const carers = await fetchTherapistJson<RawCarerBase[]>(
    '/useractivities/therapist/carers-with-children',
  )
  const enriched = await Promise.all(
    carers.map(async (carer): Promise<CarerWithChildren> => {
      const res = await apiFetch(`/children/carer/${encodeURIComponent(carer.carerId)}`, {
        method: 'GET',
        redirectOnForbidden: true,
      })
      const body = (await res.json().catch(() => ({ success: false, data: null }))) as ApiResponse<RawChild[]>
      const rawChildren = body.success && body.data ? body.data : []
      const children: ChildOption[] = rawChildren.map((c) => ({
        childId: c.id,
        childFullName: `${c.firstName} ${c.lastName}`.trim(),
        firstName: c.firstName,
        lastName: c.lastName,
        birthDate: c.birthDate ?? null,
      }))
      return { ...carer, children }
    }),
  )
  return enriched
}
