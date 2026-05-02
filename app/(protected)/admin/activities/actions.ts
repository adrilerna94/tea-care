'use server'

import { revalidatePath } from 'next/cache'
import { apiFetch } from '@/server/bff/api-client'
import { mapBackendError } from '@/auth/backend-errors'
import type { ActionResult } from '@/auth/types'
import type { CreateActivityRequest, UpdateActivityRequest } from './types'

const ADMIN_ACTIVITIES_PATH = '/admin/activities'

export async function createActivity(body: CreateActivityRequest): Promise<ActionResult> {
  let res: Response
  try {
    res = await apiFetch('/activities', {
      method: 'POST',
      body: JSON.stringify(body),
      redirectOnForbidden: true,
    })
  } catch {
    return { success: false, globalError: 'Error de conexión con el servidor' }
  }
  if (res.ok) {
    revalidatePath(ADMIN_ACTIVITIES_PATH)
    return { success: true }
  }
  const err = await res.json().catch(() => ({}))
  return { success: false, ...mapBackendError(err) }
}

export async function updateActivity(
  id: string,
  body: UpdateActivityRequest,
): Promise<ActionResult> {
  let res: Response
  try {
    res = await apiFetch(`/activities/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: JSON.stringify(body),
      redirectOnForbidden: true,
    })
  } catch {
    return { success: false, globalError: 'Error de conexión con el servidor' }
  }
  if (res.ok) {
    revalidatePath(ADMIN_ACTIVITIES_PATH)
    return { success: true }
  }
  const err = await res.json().catch(() => ({}))
  return { success: false, ...mapBackendError(err) }
}

export async function deleteActivity(id: string): Promise<ActionResult> {
  let res: Response
  try {
    res = await apiFetch(`/activities/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      redirectOnForbidden: true,
    })
  } catch {
    return { success: false, globalError: 'Error de conexión con el servidor' }
  }
  if (res.ok) {
    revalidatePath(ADMIN_ACTIVITIES_PATH)
    return { success: true }
  }
  const err = await res.json().catch(() => ({}))
  return { success: false, ...mapBackendError(err) }
}
