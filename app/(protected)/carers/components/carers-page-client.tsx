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
import { CarerRemoveDrawer } from './carer-remove-drawer'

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

  const [selectedCarerDesktop, setSelectedCarerDesktop] =
    useState<TherapistCarerView | null>(null)
  const [selectedCarerMobile, setSelectedCarerMobile] =
    useState<TherapistCarerView | null>(null)
  const [isFilterDialogOpen, setIsFilterDialogOpen] = useState(false)
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false)
  const [isAssignDialogOpen, setIsAssignDialogOpen] = useState(false)
  const [isAssignDrawerOpen, setIsAssignDrawerOpen] = useState(false)
  const [isRemoveDialogOpen, setIsRemoveDialogOpen] = useState(false)
  const [isRemoveDrawerOpen, setIsRemoveDrawerOpen] = useState(false)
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

  const handleSelectDesktop = useCallback((carer: TherapistCarerView) => {
    startPanelTransition(() => setSelectedCarerDesktop(carer))
  }, [])

  const handleSelectMobile = useCallback((carer: TherapistCarerView) => {
    startPanelTransition(() => setSelectedCarerMobile(carer))
  }, [])

  const handleClosePanelDesktop = useCallback(() => setSelectedCarerDesktop(null), [])
  const handleClosePanelMobile = useCallback(() => setSelectedCarerMobile(null), [])

  const handleRemoveOpenDesktop = useCallback((carer: TherapistCarerView) => {
    setSelectedCarerDesktop(null)
    setSelectedCarerMobile(null)
    setRemoveTarget(carer)
    setIsRemoveDialogOpen(true)
  }, [])

  const handleRemoveOpenMobile = useCallback((carer: TherapistCarerView) => {
    setSelectedCarerDesktop(null)
    setSelectedCarerMobile(null)
    setRemoveTarget(carer)
    setIsRemoveDrawerOpen(true)
  }, [])

  const handleRemoveConfirm = useCallback(
    (relationshipId: string) => {
      removeRelationship(relationshipId)
      setRemoveTarget(null)
      setIsRemoveDialogOpen(false)
      setIsRemoveDrawerOpen(false)
    },
    [removeRelationship],
  )

  const handleAssignSuccess = useCallback(
    (carerId: string, carerFullName: string) => {
      assignCarer(carerId, carerFullName)
      setIsAssignDialogOpen(false)
      setIsAssignDrawerOpen(false)
    },
    [assignCarer],
  )

  const handleOpenFilterDialog = useCallback(() => setIsFilterDialogOpen(true), [])
  const handleCloseFilterDialog = useCallback(() => setIsFilterDialogOpen(false), [])
  const handleOpenFilterDrawer = useCallback(() => setIsFilterDrawerOpen(true), [])
  const handleCloseFilterDrawer = useCallback(() => setIsFilterDrawerOpen(false), [])
  const handleOpenAssignDialog = useCallback(() => setIsAssignDialogOpen(true), [])
  const handleCloseAssignDialog = useCallback(() => setIsAssignDialogOpen(false), [])
  const handleOpenAssignDrawer = useCallback(() => setIsAssignDrawerOpen(true), [])
  const handleCloseAssignDrawer = useCallback(() => setIsAssignDrawerOpen(false), [])
  const handleCloseRemove = useCallback(() => {
    setRemoveTarget(null)
    setIsRemoveDialogOpen(false)
    setIsRemoveDrawerOpen(false)
  }, [])

  const activeDetailCarer = selectedCarerDesktop ?? selectedCarerMobile
  const selectedChildren = useMemo(
    () => (activeDetailCarer ? (childrenMap[activeDetailCarer.carerId] ?? []) : []),
    [activeDetailCarer, childrenMap],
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
          onOpenFilters={handleOpenFilterDialog}
          onOpenFiltersMobile={handleOpenFilterDrawer}
          onAssignCarer={handleOpenAssignDialog}
          onCreateCarer={handleOpenAssignDrawer}
        />

        {/* Desktop table */}
        <div className="hidden md:block">
          <CarersTable
            carers={filtered}
            childrenMap={childrenMap}
            onSelect={handleSelectDesktop}
            onRemove={handleRemoveOpenDesktop}
          />
        </div>

        {/* Mobile grid */}
        <div className="block md:hidden">
          <CarersGrid
            carers={filtered}
            childrenMap={childrenMap}
            onSelect={handleSelectMobile}
            onRemove={handleRemoveOpenMobile}
          />
        </div>
      </div>

      {/* Desktop slide-over */}
      <CarerSlideOver
        carer={selectedCarerDesktop}
        children={selectedChildren}
        isChildrenLoading={isChildrenLoading}
        isOpen={selectedCarerDesktop !== null}
        onClose={handleClosePanelDesktop}
        onRemove={handleRemoveOpenDesktop}
      />

      {/* Mobile bottom drawer */}
      <CarerBottomDrawer
        carer={selectedCarerMobile}
        children={selectedChildren}
        isChildrenLoading={isChildrenLoading}
        isOpen={selectedCarerMobile !== null}
        onClose={handleClosePanelMobile}
        onRemove={handleRemoveOpenMobile}
      />

      {/* Filter — desktop dialog */}
      <CarerFilterDialog
        isOpen={isFilterDialogOpen}
        onClose={handleCloseFilterDialog}
        filters={filters}
        onApply={applyFilters}
        onClear={clearFilters}
      />

      {/* Filter — mobile drawer */}
      <CarerFilterDrawer
        isOpen={isFilterDrawerOpen}
        onClose={handleCloseFilterDrawer}
        filters={filters}
        onApply={applyFilters}
        onClear={clearFilters}
      />

      {/* Assign — desktop dialog */}
      <div className="hidden md:block">
        <CarerAssignDialog
          isOpen={isAssignDialogOpen}
          onClose={handleCloseAssignDialog}
          therapistId={therapistId}
          therapistCarers={optimisticCarers}
          onSuccess={handleAssignSuccess}
        />
      </div>

      {/* Assign — mobile drawer */}
      <div className="block md:hidden">
        <CarerAssignDrawer
          isOpen={isAssignDrawerOpen}
          onClose={handleCloseAssignDrawer}
          therapistId={therapistId}
          therapistCarers={optimisticCarers}
          onSuccess={handleAssignSuccess}
        />
      </div>

      {/* Remove — desktop dialog */}
      <CarerRemoveDialog
        carer={removeTarget}
        isOpen={isRemoveDialogOpen}
        onClose={handleCloseRemove}
        onConfirm={handleRemoveConfirm}
      />

      {/* Remove — mobile drawer */}
      <CarerRemoveDrawer
        carer={removeTarget}
        isOpen={isRemoveDrawerOpen}
        onClose={handleCloseRemove}
        onConfirm={handleRemoveConfirm}
      />
    </div>
  )
}
