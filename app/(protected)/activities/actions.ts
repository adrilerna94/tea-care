'use server'

import { revalidatePath } from 'next/cache'
import { registerLogSchema } from './schemas'
import type { RegisterLogSchema } from './schemas'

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
