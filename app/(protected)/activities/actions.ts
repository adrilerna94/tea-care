'use server'

import { revalidatePath } from 'next/cache'
import { apiFetch } from '@/lib/api-fetch'
import { registerLogSchema } from './schemas'
import type { RegisterLogSchema } from './schemas'
import type { ApiResponse, CreateUserActivityDto, UserActivityResponseDto } from './types'

export async function toggleFavoriteAction(
  activityId: string,
): Promise<{ success: boolean; error?: string }> {
  try {
    await apiFetch<ApiResponse<boolean>>(
      `/useractivityfavorites/activities/${encodeURIComponent(activityId)}/toggle-favorite`,
      { method: 'PATCH' },
    )
    revalidatePath('/activities')
    return { success: true }
  } catch (err) {
    return { success: false, error: (err as Error).message }
  }
}

export async function assignActivityToCarerAction(
  dto: CreateUserActivityDto,
): Promise<{ success: boolean; data?: UserActivityResponseDto; error?: string }> {
  try {
    const now = new Date().toISOString()
    const data: UserActivityResponseDto = {
      id: `ua-${dto.activityId}-${dto.userId}-${Date.now()}`,
      userId: dto.userId,
      activityId: dto.activityId,
      childId: dto.childId ?? null,
      createdAt: now,
      updatedAt: null,
    }
    revalidatePath('/activities')
    return { success: true, data }
  } catch (err) {
    return { success: false, error: (err as Error).message }
  }
}

export async function bulkAssignActivityAction(
  activityId: string,
  carerIds: string[],
): Promise<{ success: boolean; data?: UserActivityResponseDto[]; error?: string }> {
  try {
    const now = new Date().toISOString()
    const data: UserActivityResponseDto[] = carerIds.map((userId) => ({
      id: `ua-${activityId}-${userId}-${Date.now()}`,
      userId,
      activityId,
      childId: null,
      createdAt: now,
      updatedAt: null,
    }))
    revalidatePath('/activities')
    return { success: true, data }
  } catch (err) {
    return { success: false, error: (err as Error).message }
  }
}

export async function bulkAssignActivitiesAction(
  assignments: Array<{ activityId: string; carerId: string; childId: string }>,
): Promise<{
  success: boolean
  data?: { created: number; updated: number }
  error?: string
}> {
  try {
    const now = new Date().toISOString()
    let created = 0
    const updated = 0
    assignments.forEach(({ activityId, carerId, childId }) => {
      void now
      void activityId
      void carerId
      void childId
      created++
    })
    revalidatePath('/activities')
    return { success: true, data: { created, updated } }
  } catch (err) {
    return { success: false, error: (err as Error).message }
  }
}

export async function unassignActivityAction(
  userActivityId: string,
): Promise<{ success: boolean; error?: string }> {
  try {
    void userActivityId
    revalidatePath('/activities')
    return { success: true }
  } catch (err) {
    return { success: false, error: (err as Error).message }
  }
}

export async function registerActivityLogAction(
  userActivityId: string,
  data: RegisterLogSchema,
): Promise<{ success: boolean; error?: string }> {
  const parsed = registerLogSchema.safeParse(data)
  if (!parsed.success) {
    return { success: false, error: 'Datos de formulario inválidos' }
  }
  try {
    await apiFetch<ApiResponse<unknown>>('/useractivitylogs', {
      method: 'POST',
      body: JSON.stringify({
        userActivityId,
        status: parsed.data.status,
        logDate: parsed.data.date,
        notes: parsed.data.notes ?? null,
      }),
    })
    revalidatePath('/activities')
    return { success: true }
  } catch (err) {
    return { success: false, error: (err as Error).message }
  }
}
