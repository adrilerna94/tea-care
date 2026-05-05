'use client'

import { useState, useMemo, useCallback, useEffect, useTransition } from 'react'
import type { TherapistCarerView } from '@/types/api'
import type { CarerChild } from '../types'
import { computeTherapistStats } from '../utils'
import { getCarerChildren } from '../data'
import { useCarerFilters } from '../hooks/use-carer-filters'
import { useRelationshipActions } from '../hooks/use-relationship-actions'
import { CarersHeader } from './carers-header'
import { CarersToolbar } from './carers-toolbar'
import { CarersStatCards } from './carers-stat-cards'
import { CarersTable } from './carers-table'
import { CarersGrid } from './carers-grid'
import { CarerSlideOver } from './carer-slide-over'
import { CarerBottomDrawer } from './carer-bottom-drawer'
import { CarerFilterDialog } from './carer-filter-dialog'
import { CarerFilterDrawer } from './carer-filter-drawer'
import { CarerAssignDialog } from './carer-assign-dialog'
import { CarerAssignDrawer } from './carer-assign-drawer'
import { CarerRemoveDialog } from './carer-remove-dialog'

interface CarersPageClientProps {
  initialCarers: TherapistCarerView[]
  therapistId: string
}

export function CarersPageClient({ initialCarers, therapistId }: CarersPageClientProps) {
  const { optimisticCarers, removeRelationship, assignCarer } = useRelationshipActions(
    initialCarers,
    therapistId,
  )
  const { filters, filtered, setSearch, applyFilters, clearFilters, activeFilterCount } =
    useCarerFilters(optimisticCarers)

  const [selectedCarer, setSelectedCarer] = useState<TherapistCarerView | null>(null)
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [isAssignOpen, setIsAssignOpen] = useState(false)
  const [removeTarget, setRemoveTarget] = useState<TherapistCarerView | null>(null)
  const [childrenMap, setChildrenMap] = useState<Record<string, CarerChild[]>>({})
  const [isChildrenLoading, setIsChildrenLoading] = useState(false)
  const [, startPanelTransition] = useTransition()

  const stats = useMemo(() => computeTherapistStats(optimisticCarers), [optimisticCarers])

  const carerIdsKey = useMemo(
    () => [...new Set(optimisticCarers.map((c) => c.carerId))].sort().join(','),
    [optimisticCarers],
  )

  useEffect(() => {
    if (!carerIdsKey) return
    setIsChildrenLoading(true)
    const ids = carerIdsKey.split(',')
    Promise.all(ids.map((id) => getCarerChildren(id))).then((results) => {
      const map: Record<string, CarerChild[]> = {}
      ids.forEach((id, i) => {
        map[id] = results[i]
      })
      setChildrenMap(map)
      setIsChildrenLoading(false)
    })
  }, [carerIdsKey])

  const handleSelect = useCallback((carer: TherapistCarerView) => {
    startPanelTransition(() => setSelectedCarer(carer))
  }, [])

  const handleClosePanel = useCallback(() => setSelectedCarer(null), [])

  const handleRemoveOpen = useCallback((carer: TherapistCarerView) => {
    setSelectedCarer(null)
    setRemoveTarget(carer)
  }, [])

  const handleRemoveConfirm = useCallback(
    (relationshipId: string) => {
      removeRelationship(relationshipId)
      setRemoveTarget(null)
    },
    [removeRelationship],
  )

  const handleAssignSuccess = useCallback(
    (carerId: string, carerFullName: string) => {
      assignCarer(carerId, carerFullName)
      setIsAssignOpen(false)
    },
    [assignCarer],
  )

  const handleOpenFilters = useCallback(() => setIsFilterOpen(true), [])
  const handleCloseFilters = useCallback(() => setIsFilterOpen(false), [])
  const handleOpenAssign = useCallback(() => setIsAssignOpen(true), [])
  const handleCloseAssign = useCallback(() => setIsAssignOpen(false), [])
  const handleCloseRemove = useCallback(() => setRemoveTarget(null), [])

  const selectedChildren = useMemo(
    () => (selectedCarer ? (childrenMap[selectedCarer.carerId] ?? []) : []),
    [selectedCarer, childrenMap],
  )

  return (
    <div className="min-h-screen bg-[--bg-app]">
      <div className="mx-auto max-w-7xl px-4 py-6 space-y-5">
        <CarersHeader totalVisible={filtered.length} totalAll={optimisticCarers.length} />

        <CarersStatCards stats={stats} />

        <CarersToolbar
          searchValue={filters.search}
          onSearchChange={setSearch}
          activeFilterCount={activeFilterCount}
          onOpenFilters={handleOpenFilters}
          onAssignCarer={handleOpenAssign}
        />

        {/* Desktop table */}
        <div className="hidden md:block">
          <CarersTable
            carers={filtered}
            childrenMap={childrenMap}
            onSelect={handleSelect}
          />
        </div>

        {/* Mobile grid */}
        <div className="block md:hidden">
          <CarersGrid
            carers={filtered}
            childrenMap={childrenMap}
            onSelect={handleSelect}
            onRemove={handleRemoveOpen}
          />
        </div>
      </div>

      {/* Desktop slide-over */}
      <div className="hidden md:block">
        <CarerSlideOver
          carer={selectedCarer}
          children={selectedChildren}
          isChildrenLoading={isChildrenLoading}
          isOpen={selectedCarer !== null}
          onClose={handleClosePanel}
          onRemove={handleRemoveOpen}
        />
      </div>

      {/* Mobile bottom drawer */}
      <div className="block md:hidden">
        <CarerBottomDrawer
          carer={selectedCarer}
          children={selectedChildren}
          isChildrenLoading={isChildrenLoading}
          isOpen={selectedCarer !== null}
          onClose={handleClosePanel}
          onRemove={handleRemoveOpen}
        />
      </div>

      {/* Filter — desktop dialog */}
      <div className="hidden md:block">
        <CarerFilterDialog
          isOpen={isFilterOpen}
          onClose={handleCloseFilters}
          filters={filters}
          onApply={applyFilters}
          onClear={clearFilters}
        />
      </div>

      {/* Filter — mobile drawer */}
      <div className="block md:hidden">
        <CarerFilterDrawer
          isOpen={isFilterOpen}
          onClose={handleCloseFilters}
          filters={filters}
          onApply={applyFilters}
          onClear={clearFilters}
        />
      </div>

      {/* Assign — desktop dialog */}
      <div className="hidden md:block">
        <CarerAssignDialog
          isOpen={isAssignOpen}
          onClose={handleCloseAssign}
          therapistId={therapistId}
          therapistCarers={optimisticCarers}
          onSuccess={handleAssignSuccess}
        />
      </div>

      {/* Assign — mobile drawer */}
      <div className="block md:hidden">
        <CarerAssignDrawer
          isOpen={isAssignOpen}
          onClose={handleCloseAssign}
          therapistId={therapistId}
          therapistCarers={optimisticCarers}
          onSuccess={handleAssignSuccess}
        />
      </div>

      <CarerRemoveDialog
        carer={removeTarget}
        isOpen={removeTarget !== null}
        onClose={handleCloseRemove}
        onConfirm={handleRemoveConfirm}
      />
    </div>
  )
}
