'use client'

import { useState, useDeferredValue, useMemo } from 'react'
import type { TherapistCarerView } from '@/types/api'
import type { CarerFilters } from '../types'
import { filterCarers } from '../utils'

const DEFAULT_FILTERS: CarerFilters = {
  search: '',
  progressStatus: '',
  city: '',
}

export function useCarerFilters(carers: TherapistCarerView[]) {
  const [filters, setFilters] = useState<CarerFilters>(DEFAULT_FILTERS)
  const deferredSearch = useDeferredValue(filters.search)

  const effectiveFilters = useMemo(
    () => ({ ...filters, search: deferredSearch }),
    [filters, deferredSearch],
  )

  const filtered = useMemo(
    () => filterCarers(carers, effectiveFilters),
    [carers, effectiveFilters],
  )

  const activeFilterCount = useMemo(
    () => [filters.progressStatus, filters.city].filter(Boolean).length,
    [filters.progressStatus, filters.city],
  )

  function setSearch(search: string) {
    setFilters((prev) => ({ ...prev, search }))
  }

  function applyFilters(partial: Partial<Omit<CarerFilters, 'search'>>) {
    setFilters((prev) => ({ ...prev, ...partial }))
  }

  function clearFilters() {
    setFilters(DEFAULT_FILTERS)
  }

  return { filters, filtered, setSearch, applyFilters, clearFilters, activeFilterCount }
}
