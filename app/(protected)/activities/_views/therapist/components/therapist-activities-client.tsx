'use client'

import { useState, useMemo, useCallback, useTransition } from 'react'
import type { TherapistActivityView, TherapistActivityStats } from '../../../types'
import { useTherapistActivityFilters } from '../hooks/use-therapist-activity-filters'
import { TherapistActivitiesToolbar } from './therapist-activities-toolbar'
import { TherapistActivityStatCards } from './therapist-activity-stat-cards'
import { TherapistActivitiesTable } from './therapist-activities-table'
import { TherapistActivitiesGrid } from './therapist-activities-grid'
import { TherapistActivitySlideOver } from './therapist-activity-slide-over'
import { TherapistActivityDrawer } from './therapist-activity-drawer'
import { TherapistFilterDialog } from './therapist-filter-dialog'
import { TherapistFilterDrawer } from './therapist-filter-drawer'

interface TherapistActivitiesClientProps {
  initialActivities: TherapistActivityView[]
  therapistId: string
}

function computeTherapistActivityStats(a: TherapistActivityView[]): TherapistActivityStats {
  return {
    totalActivities: a.length,
    totalAssignments: a.reduce((s, x) => s + x.totalAssigned, 0),
    avgProgress:
      a.length === 0
        ? 0
        : Math.round(a.reduce((s, x) => s + x.avgProgress, 0) / a.length),
    fullyCompleted: a.filter((x) => x.avgProgress === 100).length,
  }
}

export function TherapistActivitiesClient({
  initialActivities,
}: TherapistActivitiesClientProps) {
  const { filters, filtered, setSearch, applyFilters, clearFilters, activeFilterCount } =
    useTherapistActivityFilters(initialActivities)

  const [selectedActivity, setSelectedActivity] = useState<TherapistActivityView | null>(
    null,
  )
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [, startTransition] = useTransition()

  const stats = useMemo(() => computeTherapistActivityStats(filtered), [filtered])

  const handleSelect = useCallback(
    (a: TherapistActivityView) => {
      startTransition(() => {
        setSelectedActivity(a)
      })
    },
    [],
  )

  const handleClose = useCallback(() => {
    setSelectedActivity(null)
  }, [])

  const handleOpenFilter = useCallback(() => {
    startTransition(() => {
      setIsFilterOpen(true)
    })
  }, [])

  const handleCloseFilter = useCallback(() => {
    setIsFilterOpen(false)
  }, [])

  return (
    <div className="min-h-screen bg-[--bg-app]">
      <div className="max-w-7xl mx-auto px-4 py-6 space-y-5">
        <TherapistActivitiesToolbar
          totalVisible={filtered.length}
          totalAll={initialActivities.length}
          searchValue={filters.search}
          onSearchChange={setSearch}
          activeFilterCount={activeFilterCount}
          onOpenFilters={handleOpenFilter}
        />

        <TherapistActivityStatCards stats={stats} />

        {/* Desktop table */}
        <div className="hidden md:block">
          <TherapistActivitiesTable activities={filtered} onSelect={handleSelect} />
        </div>

        {/* Mobile card grid */}
        <div className="block md:hidden">
          <TherapistActivitiesGrid activities={filtered} onSelect={handleSelect} />
        </div>
      </div>

      {/* Desktop slide-over */}
      <div className="hidden md:block">
        <TherapistActivitySlideOver
          activity={selectedActivity}
          isOpen={selectedActivity !== null}
          onClose={handleClose}
        />
      </div>

      {/* Mobile drawer */}
      <div className="block md:hidden">
        <TherapistActivityDrawer
          activity={selectedActivity}
          isOpen={selectedActivity !== null}
          onClose={handleClose}
        />
      </div>

      {/* Filter dialog (desktop) */}
      <div className="hidden md:block">
        <TherapistFilterDialog
          isOpen={isFilterOpen}
          onClose={handleCloseFilter}
          filters={filters}
          onApply={applyFilters}
          onClear={clearFilters}
          activeFilterCount={activeFilterCount}
        />
      </div>

      {/* Filter drawer (mobile) */}
      <div className="block md:hidden">
        <TherapistFilterDrawer
          isOpen={isFilterOpen}
          onClose={handleCloseFilter}
          filters={filters}
          onApply={applyFilters}
          onClear={clearFilters}
          activeFilterCount={activeFilterCount}
        />
      </div>
    </div>
  )
}
