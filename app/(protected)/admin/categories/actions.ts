'use server'

import { revalidatePath } from 'next/cache'
import { apiFetch } from '@/server/bff/api-client'
import { mapBackendError } from '@/auth/backend-errors'
import type { ActionResult } from '@/auth/types'
import type { CreateCategoryFormValues } from './schemas/create-category-schema'

const ADMIN_CATEGORIES_PATH = '/admin/categories'
const CATEGORY_NAME_TAKEN = 'Ya existe una categoría con este nombre'

function toCategoryBody(data: CreateCategoryFormValues) {
  return {
    name: data.name.trim(),
    urlImage: data.urlImage?.trim() || null,
  }
}

export async function createCategory(
  data: CreateCategoryFormValues,
): Promise<ActionResult> {
  let res: Response
  try {
    res = await apiFetch('/categories', {
      method: 'POST',
      body: JSON.stringify(toCategoryBody(data)),
      redirectOnForbidden: true,
    })
  } catch {
    return { success: false, globalError: 'Error de conexión con el servidor' }
  }
  if (res.ok) {
    revalidatePath(ADMIN_CATEGORIES_PATH)
    return { success: true }
  }
  const body = await res.json().catch(() => ({}))
  return { success: false, ...mapBackendError(body) }
}

export async function updateCategory(
  id: number,
  data: CreateCategoryFormValues,
): Promise<ActionResult> {
  let res: Response
  try {
    res = await apiFetch(`/categories/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: JSON.stringify(toCategoryBody(data)),
      redirectOnForbidden: true,
    })
  } catch {
    return { success: false, globalError: 'Error de conexión con el servidor' }
  }
  if (res.ok) {
    revalidatePath(ADMIN_CATEGORIES_PATH)
    return { success: true }
  }
  const body = await res.json().catch(() => ({}))
  return { success: false, ...mapBackendError(body) }
}

export async function checkCategoryNameAvailable(
  name: string,
  excludeId?: number,
): Promise<{ available: true } | { available: false; message: string }> {
  const trimmed = name.trim().toLowerCase()
  if (!trimmed) return { available: true }

  const res = await apiFetch('/categories', { method: 'GET', redirectOnForbidden: true })
  if (!res.ok) return { available: true }

  const data = (await res.json()) as Array<{ id: number; name: string }>
  const taken = data.some(
    (c) =>
      c.name.trim().toLowerCase() === trimmed &&
      (excludeId === undefined || c.id !== excludeId),
  )

  return taken ? { available: false, message: CATEGORY_NAME_TAKEN } : { available: true }
}

export async function deleteCategory(id: number): Promise<ActionResult> {
  let res: Response
  try {
    res = await apiFetch(`/categories/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      redirectOnForbidden: true,
    })
  } catch {
    return { success: false, globalError: 'Error de conexión con el servidor' }
  }
  if (res.ok) {
    revalidatePath(ADMIN_CATEGORIES_PATH)
    return { success: true }
  }
  const body = await res.json().catch(() => ({}))
  return { success: false, ...mapBackendError(body) }
}
