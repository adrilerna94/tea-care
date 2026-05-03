'use server'

import { revalidatePath } from 'next/cache'
import type { ActionResult } from '@/auth/types'
import {
  registerLogSchema,
  type RegisterLogSchema,
} from './_shared/schemas/activity-schemas'

const ACTIVITIES_PATH = '/activities'

// TODO: PATCH /carers/activities/{userActivityId}/favorite via apiFetch + mapBackendError.
export async function toggleFavoriteAction(
  userActivityId: string,
  nextValue: boolean,
): Promise<ActionResult> {
  if (process.env.NODE_ENV !== 'production') {
    console.debug('toggleFavoriteAction stub', { userActivityId, nextValue })
  }
  revalidatePath(ACTIVITIES_PATH)
  return { success: true }
}

// TODO: POST /carers/activities/{userActivityId}/logs via apiFetch + mapBackendError.
export async function registerActivityLogAction(
  userActivityId: string,
  data: RegisterLogSchema,
): Promise<ActionResult> {
  const parsed = registerLogSchema.safeParse(data)
  if (!parsed.success) {
    const fieldErrors = parsed.error.issues.map((issue) => ({
      field: issue.path.join('.') || 'root',
      message: issue.message,
    }))
    return { success: false, fieldErrors }
  }

  if (process.env.NODE_ENV !== 'production') {
    console.debug('registerActivityLogAction stub', { userActivityId, data: parsed.data })
  }
  revalidatePath(ACTIVITIES_PATH)
  return { success: true }
}
