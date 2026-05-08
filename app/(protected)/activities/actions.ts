'use server'

import { revalidatePath } from 'next/cache'
import { registerLogSchema } from './schemas'
import type { RegisterLogSchema } from './schemas'
import type { CreateUserActivityDto, UserActivityResponseDto } from './types'

export async function toggleFavoriteAction(
  userActivityId: string,
  isFavorite: boolean,
): Promise<{ success: boolean; error?: string }> {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_MOCK_API_BASE_URL
    const res = await fetch(`${baseUrl}/user-activities/${userActivityId}/favorite`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isFavorite }),
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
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
    const baseUrl = process.env.NEXT_PUBLIC_MOCK_API_BASE_URL
    const res = await fetch(`${baseUrl}/user-activities/${userActivityId}/logs`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        logDate: parsed.data.date,
        statusId: parsed.data.status,
        notes: parsed.data.notes ?? null,
      }),
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    revalidatePath('/activities')
    return { success: true }
  } catch (err) {
    return { success: false, error: (err as Error).message }
  }
}
