'use client'

import { useState, useMemo, useCallback, useDeferredValue } from 'react'
import type { TherapistActivityView, TherapistActivityFilters } from '../../../types'

const DEFAULT_FILTERS: TherapistActivityFilters = {
  search: '',
  categoryId: '',
  progressStatus: '',
}

function filterTherapistActivities(
  activities: TherapistActivityView[],
  filters: TherapistActivityFilters,
): TherapistActivityView[] {
  return activities.filter((a) => {
    if (filters.search) {
      const q = filters.search.toLowerCase()
      const matchTitle = a.title.toLowerCase().includes(q)
      const matchObj = a.objective?.toLowerCase().includes(q) ?? false
      if (!matchTitle && !matchObj) return false
    }
    if (filters.categoryId && String(a.categoryId) !== filters.categoryId) return false
    if (filters.progressStatus) {
      const p = a.avgProgress
      if (filters.progressStatus === 'completed' && p !== 100) return false
      if (filters.progressStatus === 'in_progress' && !(p > 0 && p < 100)) return false
      if (filters.progressStatus === 'not_started' && p !== 0) return false
    }
    return true
  })
}

export function useTherapistActivityFilters(activities: TherapistActivityView[]) {
  const [filters, setFilters] = useState<TherapistActivityFilters>(DEFAULT_FILTERS)
  const deferredSearch = useDeferredValue(filters.search)
  const effectiveFilters = useMemo(
    () => ({ ...filters, search: deferredSearch }),
    [filters, deferredSearch],
  )
  const filtered = useMemo(
    () => filterTherapistActivities(activities, effectiveFilters),
    [activities, effectiveFilters],
  )
  const setSearch = useCallback((v: string) => {
    setFilters((prev) => ({ ...prev, search: v }))
  }, [])
  const applyFilters = useCallback((partial: Partial<TherapistActivityFilters>) => {
    setFilters((prev) => ({ ...prev, ...partial }))
  }, [])
  const clearFilters = useCallback(() => setFilters(DEFAULT_FILTERS), [])
  const activeFilterCount = useMemo(() => {
    let n = 0
    if (filters.categoryId) n++
    if (filters.progressStatus) n++
    return n
  }, [filters])

  return { filters, filtered, setSearch, applyFilters, clearFilters, activeFilterCount }
}
