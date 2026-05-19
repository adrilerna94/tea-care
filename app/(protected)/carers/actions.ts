'use server'

import { revalidatePath } from 'next/cache'
import { apiFetch } from '@/server/bff/api-client'
import { mapBackendError } from '@/auth/backend-errors'
import type { ChildOption } from '../activities/types'

const CARERS_PATH = '/carers'
const RELATIONSHIPS_BASE = '/therapistcarerrelationships'

export async function assignCarerAction(
  therapistId: string,
  carerId: string,
): Promise<{ success: boolean; error?: string; alreadyExists?: boolean }> {
  let res: Response
  try {
    res = await apiFetch(RELATIONSHIPS_BASE, {
      method: 'POST',
      body: JSON.stringify({ therapistId, carerId }),
      redirectOnForbidden: true,
    })
  } catch {
    return { success: false, error: 'Error de conexión con el servidor' }
  }
  if (res.ok) {
    revalidatePath(CARERS_PATH)
    return { success: true }
  }
  const body = await res.json().catch(() => ({}))
  const rawCode = body.errorCode || body.message || ''
  if (
    rawCode === 'RELATIONSHIP_ALREADY_EXISTS' ||
    rawCode === 'RelationshipAlreadyExists'
  ) {
    return {
      success: false,
      alreadyExists: true,
      error: mapBackendError(body).globalError,
    }
  }
  return { success: false, error: mapBackendError(body).globalError }
}

export async function removeCarerRelationshipAction(
  relationshipId: string,
): Promise<{ success: boolean; error?: string }> {
  let res: Response
  try {
    res = await apiFetch(`${RELATIONSHIPS_BASE}/${relationshipId}`, {
      method: 'DELETE',
      redirectOnForbidden: true,
    })
  } catch {
    return { success: false, error: 'Error de conexión con el servidor' }
  }
  if (res.ok) {
    revalidatePath(CARERS_PATH)
    return { success: true }
  }
  const body = await res.json().catch(() => ({}))
  return { success: false, error: mapBackendError(body).globalError }
}

export async function updateCarerRelationshipAction(
  relationshipId: string,
  isActive: boolean,
): Promise<{ success: boolean; error?: string }> {
  let res: Response
  try {
    res = await apiFetch(
      `${RELATIONSHIPS_BASE}/${encodeURIComponent(relationshipId)}?isActive=${isActive}`,
      {
        method: 'PATCH',
        redirectOnForbidden: true,
      },
    )
  } catch {
    return { success: false, error: 'Error de conexión con el servidor' }
  }
  if (res.ok) {
    revalidatePath(CARERS_PATH)
    return { success: true }
  }
  const body = await res.json().catch(() => ({}))
  return { success: false, error: mapBackendError(body).globalError }
}

export async function getCarerChildrenAction(carerId: string): Promise<ChildOption[]> {
  let res: Response
  try {
    res = await apiFetch(`/children/carer/${encodeURIComponent(carerId)}`, {
      redirectOnForbidden: true,
    })
  } catch {
    return []
  }
  if (!res.ok) return []
  const body = await res.json().catch(() => ({ success: false, data: null }))
  if (!body.success || !body.data) return []
  return (
    body.data as Array<{
      id: string
      firstName: string
      lastName: string
      birthDate?: string | null
    }>
  ).map((c) => ({
    childId: c.id,
    childFullName: `${c.firstName} ${c.lastName}`.trim(),
    firstName: c.firstName,
    lastName: c.lastName,
    birthDate: c.birthDate ?? null,
  }))
}
