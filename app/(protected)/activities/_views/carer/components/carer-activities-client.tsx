'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import type { CarerActivity, GroupedCarerActivity } from '../../../_shared/types'
import { computeActivityStats, groupCarerActivities } from '../../../_shared/utils'
import { useActivityFilters } from '../hooks/use-activity-filters'
import { useFavoriteToggle } from '../hooks/use-favorite-toggle'
import { deleteActivityAssignmentAction } from '../actions'
import { toastSuccess, toastError } from '@/lib/toast-adapters'
import { CarerToolbar } from './carer-toolbar'
import { CarerStatCards } from './carer-stat-cards'
import { CarerTable } from './carer-table'
import { CarerGrid } from './carer-grid'
import { CarerDetailPanel } from './carer-detail-panel'
import { CarerFilterModal } from './carer-filter-modal'
import { CarerRegisterModal } from './carer-register-modal'
import { BulkAssignActivitiesDialog } from './bulk-assign/bulk-assign-activities-dialog'
import { BulkAssignActivitiesDrawer } from './bulk-assign/bulk-assign-activities-drawer'
import { CarerAssignFabButton } from './carer-assign-fab-button'

export interface CarerActivitiesClientProps {
  initialActivities: CarerActivity[]
  carerId: string
  currentUserName: string
}

export function CarerActivitiesClient({
  initialActivities,
  carerId,
  currentUserName,
}: CarerActivitiesClientProps) {
  const router = useRouter()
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
  const grouped = useMemo(() => groupCarerActivities(filtered), [filtered])

  const [selectedActivity, setSelectedActivity] = useState<GroupedCarerActivity | null>(
    null,
  )
  const [registerTarget, setRegisterTarget] = useState<GroupedCarerActivity | null>(null)
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [assignOpen, setAssignOpen] = useState(false)
  const [isDesktop, setIsDesktop] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    setIsDesktop(mq.matches)
    const h = (e: MediaQueryListEvent) => setIsDesktop(e.matches)
    mq.addEventListener('change', h)
    return () => mq.removeEventListener('change', h)
  }, [])

  const handleSelect = useCallback(
    (a: GroupedCarerActivity) => setSelectedActivity(a),
    [],
  )
  const handleCloseDetail = useCallback(() => setSelectedActivity(null), [])
  const handleRegisterFromList = useCallback(
    (a: GroupedCarerActivity) => setRegisterTarget(a),
    [],
  )
  const handleRegisterFromDetail = useCallback((a: GroupedCarerActivity) => {
    setSelectedActivity(null)
    setRegisterTarget(a)
  }, [])
  const handleRegisterFromToolbar = useCallback(() => {
    if (grouped.length > 0) setRegisterTarget(grouped[0])
  }, [grouped])
  const handleCloseRegister = useCallback(() => setRegisterTarget(null), [])
  const handleOpenFilters = useCallback(() => setIsFilterOpen(true), [])
  const handleCloseFilters = useCallback(() => setIsFilterOpen(false), [])
  const handleToggleFav = useCallback(
    (id: string, current: boolean) => toggleFavorite(id, current),
    [toggleFavorite],
  )

  const handleDeleteActivityAssignment = useCallback(
    async (userActivityId: string) => {
      try {
        await deleteActivityAssignmentAction(userActivityId)
        toastSuccess(
          'Asignación eliminada',
          'La actividad ha sido desasignada del child.',
        )
        router.refresh()
        setSelectedActivity(null)
      } catch (err) {
        const code = (err as Error & { code?: string }).code
        if (code === 'UNAUTHORIZED_TO_DELETE_USER_ACTIVITY') {
          toastError(
            'Sin permiso',
            'Solo puedes eliminar asignaciones que tú mismo creaste.',
          )
        } else {
          toastError('Error al eliminar', 'No se pudo eliminar la asignación.')
        }
      }
    },
    [router],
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
        onOpenAssign={() => setAssignOpen(true)}
      />

      <CarerStatCards stats={stats} />

      <CarerTable
        activities={grouped}
        onSelect={handleSelect}
        onRegister={handleRegisterFromList}
        onToggleFav={handleToggleFav}
        className="hidden md:block"
      />

      <CarerGrid
        activities={grouped}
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
        onDeleteActivityAssignment={handleDeleteActivityAssignment}
        currentUserName={currentUserName}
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

      <div className="hidden md:block">
        <BulkAssignActivitiesDialog
          open={assignOpen && isDesktop}
          onClose={() => setAssignOpen(false)}
          carerId={carerId}
          activities={optimisticActivities}
          onSuccess={() => setAssignOpen(false)}
        />
      </div>

      <div className="block md:hidden">
        <BulkAssignActivitiesDrawer
          open={assignOpen && !isDesktop}
          onClose={() => setAssignOpen(false)}
          carerId={carerId}
          activities={optimisticActivities}
          onSuccess={() => setAssignOpen(false)}
        />
      </div>

      <CarerAssignFabButton onOpenDrawer={() => setAssignOpen(true)} />
    </div>
  )
}
