'use client'

import { useState, useMemo, useDeferredValue } from 'react'
import type { TherapistActivityView } from '../../../types'

export function useAssignActivitySearch(activities: TherapistActivityView[]) {
  const [query, setQuery] = useState('')
  const deferred = useDeferredValue(query)
  const isSearching = query !== deferred

  const results = useMemo(() => {
    if (!deferred.trim()) return activities
    const q = deferred.toLowerCase()
    return activities.filter(
      (a) =>
        a.title.toLowerCase().includes(q) || a.categoryName.toLowerCase().includes(q),
    )
  }, [activities, deferred])

  return { query, setQuery, results, isSearching }
}
