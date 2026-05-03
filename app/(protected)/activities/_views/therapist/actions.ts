'use server'

import { revalidatePath } from 'next/cache'
import {
  createActivitySchema,
  deleteActivitySchema,
  updateActivitySchema,
} from './schemas/activity-schema'
import type { ActivityActionResult, ActivityFormValues } from './types'

const ACTIVITIES_PATH = '/activities'

export async function createActivityAction(
  values: ActivityFormValues,
): Promise<ActivityActionResult> {
  const parsed = createActivitySchema.safeParse(values)
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? 'Datos inválidos' }
  }

  // TODO: Sustituir mock por POST al endpoint .NET.
  revalidatePath(ACTIVITIES_PATH)
  return { success: true }
}

export async function updateActivityAction(
  id: string,
  values: ActivityFormValues,
): Promise<ActivityActionResult> {
  const parsed = updateActivitySchema.safeParse({ id, ...values })
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? 'Datos inválidos' }
  }

  // TODO: Sustituir mock por PUT/PATCH al endpoint .NET.
  revalidatePath(ACTIVITIES_PATH)
  return { success: true }
}

export async function deleteActivityAction(id: string): Promise<ActivityActionResult> {
  const parsed = deleteActivitySchema.safeParse({ id })
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? 'Actividad no válida',
    }
  }

  // TODO: Sustituir mock por DELETE al endpoint .NET.
  revalidatePath(ACTIVITIES_PATH)
  return { success: true }
}

export async function toggleFavoriteAction(id: string): Promise<ActivityActionResult> {
  const parsed = deleteActivitySchema.safeParse({ id })
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? 'Actividad no válida',
    }
  }

  // TODO: Sustituir mock por endpoint de favorito en .NET.
  revalidatePath(ACTIVITIES_PATH)
  return { success: true }
}
