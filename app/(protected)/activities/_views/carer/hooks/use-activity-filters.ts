'use client'

import { useCallback, useDeferredValue, useMemo, useState } from 'react'
import type { ActivityFilters, CarerActivity } from '../../../_shared/types'
import { filterActivities } from '../../../_shared/utils'

const DEFAULT_FILTERS: ActivityFilters = {
  search: '',
  categories: [],
  statuses: [],
  therapist: '',
  specialty: '',
  dateFrom: '',
  dateTo: '',
  onlyFavorites: false,
}

export function useActivityFilters(activities: CarerActivity[]) {
  const [filters, setFilters] = useState<ActivityFilters>(DEFAULT_FILTERS)
  const deferredSearch = useDeferredValue(filters.search)

  const effectiveFilters = useMemo<ActivityFilters>(
    () => ({ ...filters, search: deferredSearch }),
    [filters, deferredSearch],
  )

  const filtered = useMemo(
    () => filterActivities(activities, effectiveFilters),
    [activities, effectiveFilters],
  )

  const setSearch = useCallback((value: string) => {
    setFilters((prev) => ({ ...prev, search: value }))
  }, [])

  const applyFilters = useCallback((partial: Partial<ActivityFilters>) => {
    setFilters((prev) => ({ ...prev, ...partial }))
  }, [])

  const clearFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS)
  }, [])

  const toggleFavoriteFilter = useCallback(() => {
    setFilters((prev) => ({ ...prev, onlyFavorites: !prev.onlyFavorites }))
  }, [])

  const activeFilterCount = useMemo(() => {
    let count = 0
    if (filters.categories.length > 0) count++
    if (filters.statuses.length > 0) count++
    if (filters.therapist) count++
    if (filters.specialty) count++
    if (filters.dateFrom || filters.dateTo) count++
    return count
  }, [filters])

  return {
    filters,
    filtered,
    setSearch,
    applyFilters,
    clearFilters,
    toggleFavoriteFilter,
    activeFilterCount,
  }
}
