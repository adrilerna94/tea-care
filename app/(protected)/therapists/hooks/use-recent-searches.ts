'use client'

import { useCallback, useEffect, useState } from 'react'
import { MAX_RECENT_SEARCHES, RECENT_SEARCHES_STORAGE_KEY } from '../_lib/constants'

export function useRecentSearches() {
  const [recents, setRecents] = useState<string[]>([])

  useEffect(() => {
    try {
      const raw = localStorage.getItem(RECENT_SEARCHES_STORAGE_KEY)
      if (!raw) return
      const parsed: unknown = JSON.parse(raw)
      if (Array.isArray(parsed)) {
        setRecents(parsed.filter((x): x is string => typeof x === 'string'))
      }
    } catch {
      /* noop */
    }
  }, [])

  const save = useCallback((q: string) => {
    const trimmed = q.trim()
    if (!trimmed) return
    setRecents((prev) => {
      const next = [trimmed, ...prev.filter((x) => x !== trimmed)].slice(
        0,
        MAX_RECENT_SEARCHES,
      )
      try {
        localStorage.setItem(RECENT_SEARCHES_STORAGE_KEY, JSON.stringify(next))
      } catch {
        /* noop */
      }
      return next
    })
  }, [])

  const clear = useCallback(() => {
    setRecents([])
    try {
      localStorage.removeItem(RECENT_SEARCHES_STORAGE_KEY)
    } catch {
      /* noop */
    }
  }, [])

  return { recents, save, clear }
}
