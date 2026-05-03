'use client'

import { useMemo, useState } from 'react'
import type { ActivityCategory, ActivityDifficulty, ActivityFilters } from '../types'

const initialFilters: ActivityFilters = {
  search: '',
  category: 'all',
  difficulty: 'all',
  favoritesOnly: false,
}

export function useActivityFilters() {
  const [filters, setFilters] = useState<ActivityFilters>(initialFilters)

  const activeCount = useMemo(() => {
    return [
      filters.search.trim(),
      filters.category !== 'all',
      filters.difficulty !== 'all',
      filters.favoritesOnly,
    ].filter(Boolean).length
  }, [filters])

  return {
    filters,
    activeCount,
    setSearch: (search: string) => setFilters((current) => ({ ...current, search })),
    setCategory: (category: ActivityCategory | 'all') =>
      setFilters((current) => ({ ...current, category })),
    setDifficulty: (difficulty: ActivityDifficulty | 'all') =>
      setFilters((current) => ({ ...current, difficulty })),
    setFavoritesOnly: (favoritesOnly: boolean) =>
      setFilters((current) => ({ ...current, favoritesOnly })),
    resetFilters: () => setFilters(initialFilters),
  }
}
