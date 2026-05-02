import 'server-only'

import { apiFetch } from '@/server/bff/api-client'
import type { CategoryResponse } from './types'

export type { CategoryResponse } from './types'

export async function getCategories(): Promise<CategoryResponse[]> {
  const res = await apiFetch('/categories', {
    method: 'GET',
    redirectOnForbidden: true,
  })
  if (!res.ok) return []
  return res.json() as Promise<CategoryResponse[]>
}

export async function getCategoryById(id: number): Promise<CategoryResponse | null> {
  const res = await apiFetch(`/categories/${encodeURIComponent(id)}`, {
    method: 'GET',
    redirectOnForbidden: true,
  })
  if (!res.ok) return null
  return res.json() as Promise<CategoryResponse>
}
