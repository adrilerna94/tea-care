'use client'

import { useState, useMemo, useCallback, useTransition, useOptimistic } from 'react'
import type {
  TherapistActivityView,
  TherapistActivityStats,
  CarerWithChildren,
  BulkUpdateResultItem,
  BulkUpdateActivityResponse,
  BulkUpdateActivityRequest,
} from '../../../types'
import { bulkUpdateActivitiesAction } from '../actions'
import { useTherapistActivityFilters } from '../hooks/use-therapist-activity-filters'
import { useBulkActivitySelection } from '../hooks/use-bulk-activity-selection'
import { TherapistActivitiesToolbar } from './therapist-activities-toolbar'
import { TherapistActivityStatCards } from './therapist-activity-stat-cards'
import { TherapistActivitiesTable } from './therapist-activities-table'
import { TherapistActivitiesGrid } from './therapist-activities-grid'
import { TherapistActivitySlideOver } from './therapist-activity-slide-over'
import { TherapistActivityDrawer } from './therapist-activity-drawer'
import { TherapistFilterDialog } from './therapist-filter-dialog'
import { TherapistFilterDrawer } from './therapist-filter-drawer'
import { BulkAssignDialog } from './bulk-assign/bulk-assign-dialog'
import { BulkAssignDrawer } from './bulk-assign/bulk-assign-drawer'
import { DeleteAssignConfirmDialog } from './delete-assign-confirm-dialog'
import { DeleteAssignConfirmDrawer } from './delete-assign-confirm-drawer'
import { toastWarning, toastError } from '@/lib/toast-adapters'

interface TherapistActivitiesClientProps {
  initialActivities: TherapistActivityView[]
  carersWithChildren: CarerWithChildren[]
}

type OptimisticAction = { type: 'bulkUpdate'; bulkResults: BulkUpdateResultItem[] }

function optimisticReducer(
  state: TherapistActivityView[],
  action: OptimisticAction,
): TherapistActivityView[] {
  if (action.type === 'bulkUpdate') {
    return state.map((activity) => {
      const relevant = action.bulkResults.filter(
        (r) => r.activityId === activity.activityId,
      )
      if (relevant.length === 0) return activity
      let assignments = [...activity.carerAssignments]
      for (const r of relevant) {
        if (r.status === 'created') {
          assignments.push({
            carerId: r.userId,
            carerFullName: '',
            carerEmail: '',
            userActivityId: r.userActivityId ?? '',
            childId: r.childId,
            progressPercentage: 0,
            totalLogs: 0,
            completedCount: 0,
            withHelpCount: 0,
            notCompletedCount: 0,
          })
        } else if (r.status === 'deactivated' && r.userActivityId) {
          assignments = assignments.filter((a) => a.userActivityId !== r.userActivityId)
        }
      }
      return {
        ...activity,
        carerAssignments: assignments,
        totalAssigned: assignments.length,
      }
    })
  }
  return state
}

function computeTherapistActivityStats(
  a: TherapistActivityView[],
): TherapistActivityStats {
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
  carersWithChildren,
}: TherapistActivitiesClientProps) {
  const [isPending, startTransition] = useTransition()
  const [optimisticActivities, updateOptimisticActivities] = useOptimistic(
    initialActivities,
    optimisticReducer,
  )

  const { filters, filtered, setSearch, applyFilters, clearFilters, activeFilterCount } =
    useTherapistActivityFilters(optimisticActivities)

  const bulkSelection = useBulkActivitySelection()
  const [bulkAssignOpen, setBulkAssignOpen] = useState(false)
  const [bulkAssignInitialStep, setBulkAssignInitialStep] = useState<1 | 2>(1)
  const [bulkAssignPreselected, setBulkAssignPreselected] = useState<Set<string>>(
    new Set(),
  )

  const isAllSelected =
    bulkSelection.selectedCount > 0 && bulkSelection.selectedCount === filtered.length
  const isIndeterminate = bulkSelection.selectedCount > 0 && !isAllSelected

  const [selectedActivity, setSelectedActivity] = useState<TherapistActivityView | null>(
    null,
  )
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [deleteAssignTarget, setDeleteAssignTarget] =
    useState<TherapistActivityView | null>(null)

  const handleOpenBulkAssign = useCallback(() => {
    setBulkAssignOpen(true)
  }, [])

  const handleCloseBulkAssign = useCallback(() => {
    setBulkAssignOpen(false)
    setBulkAssignPreselected(new Set())
  }, [])

  const handleBulkAssignSuccess = useCallback(() => {
    bulkSelection.clearSelection()
    setBulkAssignOpen(false)
  }, [bulkSelection])

  function handleBulkUpdateToast(result: BulkUpdateActivityResponse): void {
    const { created, deactivated, failed } = result
    if (failed === 0) return
    if ((created > 0 || deactivated > 0) && failed > 0) {
      toastWarning(
        'Asignación parcial',
        `${failed} asignación${failed !== 1 ? 'es' : ''} no se pudieron guardar`,
      )
    } else {
      toastError('No se pudo guardar las asignaciones')
    }
  }

  const handleBulkUpdate = useCallback(
    (dto: BulkUpdateActivityRequest) => {
      startTransition(async () => {
        try {
          const result = await bulkUpdateActivitiesAction(dto)
          updateOptimisticActivities({ type: 'bulkUpdate', bulkResults: result.results })
          handleBulkUpdateToast(result)
        } catch (error) {
          toastError(
            'Error al actualizar las asignaciones',
            error instanceof Error ? error.message : 'Error inesperado',
          )
        }
      })
    },
    [startTransition, updateOptimisticActivities],
  )

  const stats = useMemo(() => computeTherapistActivityStats(filtered), [filtered])

  const handleSelect = useCallback((a: TherapistActivityView) => {
    startTransition(() => {
      setSelectedActivity(a)
    })
  }, [])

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

  const handleOpenGlobalAssign = useCallback(() => {
    setBulkAssignPreselected(new Set())
    setBulkAssignInitialStep(1)
    setBulkAssignOpen(true)
  }, [])

  const handleAssign = useCallback((a: TherapistActivityView) => {
    setBulkAssignPreselected(new Set([a.activityId]))
    setBulkAssignInitialStep(1)
    setBulkAssignOpen(true)
  }, [])

  const handleEditAssign = useCallback((a: TherapistActivityView) => {
    setBulkAssignPreselected(new Set([a.activityId]))
    setBulkAssignInitialStep(2)
    setBulkAssignOpen(true)
  }, [])

  const effectivePreselected = useMemo(
    () =>
      bulkAssignPreselected.size > 0
        ? bulkAssignPreselected
        : bulkSelection.selectedActivityIds,
    [bulkAssignPreselected, bulkSelection.selectedActivityIds],
  )

  const handleRemoveAssign = useCallback((a: TherapistActivityView) => {
    setDeleteAssignTarget(a)
  }, [])

  const handleCloseDeleteAssign = useCallback(() => {
    setDeleteAssignTarget(null)
  }, [])

  const handleDeleteAssignSuccess = useCallback(() => {
    setDeleteAssignTarget(null)
  }, [])

  return (
    <div className="min-h-screen bg-[--bg-app]">
      <div className="max-w-7xl mx-auto px-4 py-6 space-y-5">
        <TherapistActivitiesToolbar
          totalVisible={filtered.length}
          totalAll={optimisticActivities.length}
          searchValue={filters.search}
          onSearchChange={setSearch}
          activeFilterCount={activeFilterCount}
          onOpenFilters={handleOpenFilter}
          onOpenGlobalAssign={handleOpenGlobalAssign}
          selectedCount={bulkSelection.selectedCount}
          isPending={isPending}
        />

        <TherapistActivityStatCards stats={stats} />

        {/* Desktop table */}
        <div className="hidden md:block">
          <TherapistActivitiesTable
            activities={filtered}
            onSelect={handleSelect}
            onAssign={handleAssign}
            onEditAssign={handleEditAssign}
            onRemoveAssign={handleRemoveAssign}
            selectedActivityIds={bulkSelection.selectedActivityIds}
            onToggleActivity={bulkSelection.toggleActivity}
            onToggleAll={() => bulkSelection.toggleAll(filtered)}
            isAllSelected={isAllSelected}
            isIndeterminate={isIndeterminate}
            onOpenBulkAssign={handleOpenBulkAssign}
            onClearSelection={bulkSelection.clearSelection}
          />
        </div>

        {/* Mobile card grid */}
        <div className="block md:hidden">
          <TherapistActivitiesGrid
            activities={filtered}
            onSelect={handleSelect}
            onAssign={handleAssign}
            onEditAssign={handleEditAssign}
            onRemoveAssign={handleRemoveAssign}
            selectedActivityIds={bulkSelection.selectedActivityIds}
            onToggleActivity={bulkSelection.toggleActivity}
            onOpenBulkAssign={handleOpenBulkAssign}
            onClearSelection={bulkSelection.clearSelection}
          />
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

      {/* Bulk assign dialog (desktop) */}
      <div className="hidden md:block">
        <BulkAssignDialog
          open={bulkAssignOpen}
          onClose={handleCloseBulkAssign}
          preselectedActivityIds={effectivePreselected}
          activities={optimisticActivities}
          carers={carersWithChildren}
          onSuccess={handleBulkAssignSuccess}
          onBulkUpdate={handleBulkUpdate}
          initialStep={bulkAssignInitialStep}
        />
      </div>

      {/* Bulk assign drawer (mobile) */}
      <div className="block md:hidden">
        <BulkAssignDrawer
          open={bulkAssignOpen}
          onClose={handleCloseBulkAssign}
          preselectedActivityIds={effectivePreselected}
          activities={optimisticActivities}
          carers={carersWithChildren}
          onSuccess={handleBulkAssignSuccess}
          onBulkUpdate={handleBulkUpdate}
          initialStep={bulkAssignInitialStep}
        />
      </div>

      {/* Delete assign confirm dialog (desktop) */}
      <div className="hidden md:block">
        {deleteAssignTarget && (
          <DeleteAssignConfirmDialog
            open
            onClose={handleCloseDeleteAssign}
            activity={deleteAssignTarget}
            onSuccess={handleDeleteAssignSuccess}
          />
        )}
      </div>

      {/* Delete assign confirm drawer (mobile) */}
      <div className="block md:hidden">
        {deleteAssignTarget && (
          <DeleteAssignConfirmDrawer
            open
            onClose={handleCloseDeleteAssign}
            activity={deleteAssignTarget}
            onSuccess={handleDeleteAssignSuccess}
          />
        )}
      </div>
    </div>
  )
}
