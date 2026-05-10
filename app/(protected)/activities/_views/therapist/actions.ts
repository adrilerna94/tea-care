'use server'

import { revalidatePath } from 'next/cache'
import { apiFetch } from '@/lib/api-fetch'
import type {
  ApiResponse,
  CreateUserActivityDto,
  BulkAssignActivityDto,
  BulkAssignActivityResponseDto,
  BulkUpdateActivityRequest,
  BulkUpdateActivityResponse,
} from '../../types'

export async function assignActivityAction(dto: CreateUserActivityDto): Promise<string> {
  const result = await apiFetch<ApiResponse<string>>('/useractivities', {
    method: 'POST',
    body: JSON.stringify(dto),
  })
  if (!result.success) throw new Error(result.message)
  revalidatePath('/activities')
  return result.data!
}

/**
 * @deprecated Usar bulkUpdateActivitiesAction (PUT) en su lugar.
 * El PUT tiene semántica de reconciliación completa y no choca
 * con la constraint UNIQUE cuando hay soft-deletes previos.
 */
export async function bulkAssignActivitiesAction(
  dto: BulkAssignActivityDto,
): Promise<BulkAssignActivityResponseDto> {
  const result = await apiFetch<ApiResponse<BulkAssignActivityResponseDto>>(
    '/useractivities/bulk',
    {
      method: 'POST',
      body: JSON.stringify(dto),
    },
  )
  if (!result.success || !result.data) throw new Error(result.message)
  revalidatePath('/activities')
  return result.data
}

export async function bulkUpdateActivitiesAction(
  dto: BulkUpdateActivityRequest,
): Promise<BulkUpdateActivityResponse> {
  const result = await apiFetch<ApiResponse<BulkUpdateActivityResponse>>(
    '/useractivities/bulk',
    { method: 'PUT', body: JSON.stringify(dto) },
  )
  if (!result.success || !result.data) throw new Error(result.message)
  revalidatePath('/activities')
  return result.data
}

export async function unassignActivityAction(userActivityId: string): Promise<void> {
  const result = await apiFetch<ApiResponse<boolean>>(
    `/useractivities/${encodeURIComponent(userActivityId)}`,
    { method: 'DELETE' },
  )
  if (!result.success) throw new Error(result.message)
  revalidatePath('/activities')
}
