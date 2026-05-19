'use server'

import { revalidatePath } from 'next/cache'
import { apiFetch } from '@/lib/api-fetch'
import { apiFetch as apiFetchRaw } from '@/server/bff/api-client'
import type {
  ApiResponse,
  BulkAssignChildrenDto,
  BulkAssignChildrenResponseDto,
  CarerBulkAssignActivityDto,
  CarerBulkAssignActivityResponseDto,
  Child,
} from '@/types/api'
import type { CarerActivity } from '../../_shared/types'

type RawChild = {
  id: string
  carerId: string
  firstName: string
  lastName: string
  birthDate: string | null
  notes: string | null
  createdAt?: string
}

export async function getCarerChildrenAction(carerId: string): Promise<Child[]> {
  const res = await apiFetchRaw(`/children/carer/${encodeURIComponent(carerId)}`, {
    method: 'GET',
    redirectOnForbidden: true,
  })
  if (!res.ok) {
    throw new Error(`Error al cargar children (${res.status})`)
  }
  const body = (await res.json().catch(() => null)) as ApiResponse<RawChild[]> | null
  if (!body?.success || !body.data) return []
  return body.data.map((c) => ({
    childId: c.id,
    carerId: c.carerId,
    firstName: c.firstName,
    lastName: c.lastName,
    fullName: `${c.firstName} ${c.lastName}`.trim(),
    birthDate: c.birthDate,
    notes: c.notes,
    createdAt: c.createdAt ?? '',
  }))
}

export async function getCarerActivitiesAction(
  carerId: string,
): Promise<CarerActivity[]> {
  const result = await apiFetch<ApiResponse<CarerActivity[]>>(
    `/careractivitiesview/${encodeURIComponent(carerId)}/activities`,
    { cache: 'no-store' },
  )
  if (!result.success || !result.data) return []
  return result.data
}

export async function bulkCreateAndAssignChildrenAction(
  dto: BulkAssignChildrenDto,
): Promise<BulkAssignChildrenResponseDto> {
  const res = await apiFetchRaw('/carer/children/bulk', {
    method: 'POST',
    body: JSON.stringify(dto),
  })
  // 200 = all OK, 207 = partial success — both are valid
  if (res.status !== 200 && res.status !== 207) {
    const body = (await res.json().catch(() => ({}))) as ApiResponse<unknown>
    throw new Error(body.message ?? `API error ${res.status}`)
  }
  const result = (await res.json()) as BulkAssignChildrenResponseDto
  revalidatePath('/activities')
  return result
}

export async function bulkAssignActivitiesToChildrenAction(
  dto: CarerBulkAssignActivityDto,
): Promise<CarerBulkAssignActivityResponseDto> {
  const res = await apiFetchRaw('/careractivities/bulk', {
    method: 'PUT',
    body: JSON.stringify(dto),
  })
  // 200 = all OK, 207 = partial success — both are valid
  if (res.status !== 200 && res.status !== 207) {
    const body = (await res.json().catch(() => ({}))) as ApiResponse<unknown>
    throw new Error(body.message ?? `API error ${res.status}`)
  }
  const result = (await res.json()) as CarerBulkAssignActivityResponseDto
  revalidatePath('/activities')
  return result
}

export async function deleteActivityAssignmentAction(
  userActivityId: string,
): Promise<void> {
  const result = await apiFetch<ApiResponse<boolean>>(
    `/useractivities/${encodeURIComponent(userActivityId)}`,
    { method: 'DELETE' },
  )
  if (!result.success) {
    const err = new Error(
      result.message ?? 'Error al eliminar la asignación',
    ) as Error & {
      code?: string
    }
    err.code = result.errors?.[0] ?? 'DELETE_FAILED'
    throw err
  }
  revalidatePath('/activities')
}

export async function deleteCarerChildRelationshipAction(
  relationshipId: string,
): Promise<void> {
  const result = await apiFetch<ApiResponse<boolean>>(
    `/carer-child-relationships/${encodeURIComponent(relationshipId)}`,
    { method: 'DELETE' },
  )
  if (!result.success) {
    throw new Error(result.message ?? 'Error al eliminar la relación')
  }
  revalidatePath('/activities')
}
