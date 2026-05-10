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

export async function getCarerChildrenAction(carerId: string): Promise<Child[]> {
  const result = await apiFetch<ApiResponse<Child[]>>(
    `/children/carer/${encodeURIComponent(carerId)}`,
  )
  if (!result.success || !result.data) return []
  return result.data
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
