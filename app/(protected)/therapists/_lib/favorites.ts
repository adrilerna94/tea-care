import 'server-only'

import { cookies } from 'next/headers'
import { FAVORITES_COOKIE_KEY } from './constants'

export async function readFavorites(): Promise<string[]> {
  const store = await cookies()
  const raw = store.get(FAVORITES_COOKIE_KEY)?.value
  if (!raw) return []
  try {
    const parsed: unknown = JSON.parse(raw)
    return Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === 'string')
      : []
  } catch {
    return []
  }
}
