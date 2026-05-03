'use client'

import { useCallback, useMemo, useState } from 'react'
import type { CarerActivity } from '../../../_shared/types'
import { computeActivityStats } from '../../../_shared/utils'
import { useActivityFilters } from '../hooks/use-activity-filters'
import { useFavoriteToggle } from '../hooks/use-favorite-toggle'
import { CarerToolbar } from './carer-toolbar'
import { CarerStatCards } from './carer-stat-cards'
import { CarerTable } from './carer-table'
import { CarerGrid } from './carer-grid'
import { CarerDetailPanel } from './carer-detail-panel'
import { CarerFilterModal } from './carer-filter-modal'
import { CarerRegisterModal } from './carer-register-modal'

export interface CarerActivitiesClientProps {
  initialActivities: CarerActivity[]
}

export function CarerActivitiesClient({ initialActivities }: CarerActivitiesClientProps) {
  const { optimisticActivities, toggleFavorite } = useFavoriteToggle(initialActivities)
  const {
    filters,
    filtered,
    setSearch,
    applyFilters,
    clearFilters,
    toggleFavoriteFilter,
    activeFilterCount,
  } = useActivityFilters(optimisticActivities)

  const stats = useMemo(() => computeActivityStats(filtered), [filtered])

  const [selectedActivity, setSelectedActivity] = useState<CarerActivity | null>(null)
  const [registerTarget, setRegisterTarget] = useState<CarerActivity | null>(null)
  const [isFilterOpen, setIsFilterOpen] = useState(false)

  const handleSelect = useCallback((a: CarerActivity) => setSelectedActivity(a), [])
  const handleCloseDetail = useCallback(() => setSelectedActivity(null), [])
  const handleRegisterFromList = useCallback(
    (a: CarerActivity) => setRegisterTarget(a),
    [],
  )
  const handleRegisterFromDetail = useCallback((a: CarerActivity) => {
    setSelectedActivity(null)
    setRegisterTarget(a)
  }, [])
  const handleRegisterFromToolbar = useCallback(() => {
    if (filtered.length > 0) setRegisterTarget(filtered[0])
  }, [filtered])
  const handleCloseRegister = useCallback(() => setRegisterTarget(null), [])
  const handleOpenFilters = useCallback(() => setIsFilterOpen(true), [])
  const handleCloseFilters = useCallback(() => setIsFilterOpen(false), [])
  const handleToggleFav = useCallback(
    (id: string, current: boolean) => toggleFavorite(id, current),
    [toggleFavorite],
  )

  return (
    <div className="flex flex-col gap-6 p-4 md:p-6 lg:p-8">
      <CarerToolbar
        searchValue={filters.search}
        onSearchChange={setSearch}
        onlyFavorites={filters.onlyFavorites}
        onToggleFavorites={toggleFavoriteFilter}
        activeFilterCount={activeFilterCount}
        onOpenFilters={handleOpenFilters}
        onRegister={handleRegisterFromToolbar}
      />

      <CarerStatCards stats={stats} />

      <CarerTable
        activities={filtered}
        onSelect={handleSelect}
        onRegister={handleRegisterFromList}
        onToggleFav={handleToggleFav}
        className="hidden md:block"
      />

      <CarerGrid
        activities={filtered}
        onSelect={handleSelect}
        onRegister={handleRegisterFromList}
        onToggleFav={handleToggleFav}
        className="md:hidden"
      />

      <CarerDetailPanel
        activity={selectedActivity}
        isOpen={selectedActivity !== null}
        onClose={handleCloseDetail}
        onRegister={handleRegisterFromDetail}
      />

      <CarerFilterModal
        isOpen={isFilterOpen}
        onClose={handleCloseFilters}
        filters={filters}
        onApply={applyFilters}
        onClear={clearFilters}
      />

      <CarerRegisterModal
        activity={registerTarget}
        isOpen={registerTarget !== null}
        onClose={handleCloseRegister}
      />
    </div>
  )
}
