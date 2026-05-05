'use server'

import { apiFetch } from '@/server/bff/api-client'
import { mapBackendError } from '@/auth/backend-errors'
import type { ActionDataResult } from '@/auth/types'
import type { TherapistCarerView, ListResponse, SingleResponse } from '@/types/api'
import type { CarerChild, CarerResponse } from './types'

export async function getTherapistCarersView(
  therapistId: string,
): Promise<TherapistCarerView[]> {
  const res = await apiFetch(`/therapistcarerview/${therapistId}/carers`, {
    redirectOnForbidden: true,
  })
  if (!res.ok) return []
  const result: ListResponse<TherapistCarerView> = await res.json()
  return result.data ?? []
}

// export async function getTherapistCarersView(
//   therapistId: string,
// ): Promise<TherapistCarerView[]> {
//   const res = await apiFetch(`/therapistcarerview/${therapistId}/carers`, {
//     redirectOnForbidden: true,
//   })
//   if (!res.ok) return []
//   const result: ListResponse<TherapistCarerView> = await res.json()
//   console.log(result.data[0]) // REMOVE after confirming field case
//   return result.data ?? []
// }

export async function getCarerDetail(
  therapistId: string,
  carerId: string,
  childId?: string,
): Promise<TherapistCarerView | null> {
  const qs = childId ? `?childId=${encodeURIComponent(childId)}` : ''
  const res = await apiFetch(`/therapist/${therapistId}/carers/${carerId}${qs}`, {
    redirectOnForbidden: true,
  })
  if (!res.ok) return null
  const json: SingleResponse<TherapistCarerView> = await res.json()
  return json.data ?? null
}

export async function getCarerChildren(carerId: string): Promise<CarerChild[]> {
  const res = await apiFetch(`/carer/${carerId}/children`, { redirectOnForbidden: true })
  if (!res.ok) return []
  const json: ListResponse<CarerChild> = await res.json()
  return json.data ?? []
}

export async function getCarerByEmail(
  email: string,
): Promise<ActionDataResult<CarerResponse>> {
  let res: Response
  try {
    res = await apiFetch('/carer/by-email', {
      method: 'POST',
      body: JSON.stringify({ email }),
    })
  } catch {
    return { success: false, globalError: 'Error de conexión con el servidor' }
  }
  if (res.ok) {
    const data: CarerResponse = await res.json()
    return { success: true, data }
  }
  const err = await res.json().catch(() => ({}))
  return { success: false, ...mapBackendError(err) }
}

// TODO: replace mock when GET /therapist/{id}/available-carers endpoint exists
// export async function getAvailableCarers(
//   _therapistId: string,
// ): Promise<AvailableCarer[]> {
//   const { MOCK_AVAILABLE_CARERS } = await import('./constants')
//   return MOCK_AVAILABLE_CARERS
// }
