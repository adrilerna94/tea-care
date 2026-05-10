import 'server-only'

import { apiFetch as _apiFetch, type ApiFetchOptions } from '@/server/bff/api-client'

export async function apiFetch<T>(path: string, options?: ApiFetchOptions): Promise<T> {
  const res = await _apiFetch(path, options)
  if (!res.ok) throw new Error(`API error ${res.status}`)
  return res.json() as Promise<T>
}
