'use client'

import { useMemo, useState } from 'react'
import { Plus, SearchX } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { EmptyState } from '@/components/ui/empty-state'
import { useMediaQuery } from '@/hooks/use-media-query'
import { ActivitiesFilters } from './activities-filters'
import { ActivitiesGrid } from './activities-grid'
import { ActivitiesStats } from './activities-stats'
import { ActivitiesTable } from './activities-table'
import { ActivityChart } from './activity-chart'
import { ActivityOverlays } from './activity-overlays'
import { DeleteActivityConfirm } from './delete-activity-confirm'
import { useActivities } from '../hooks/use-activities'
import { useActivityFilters } from '../hooks/use-activity-filters'
import type { Activity, ActivityFormValues } from '../types'

export function ActivitiesClientWrapper({
  initialActivities,
}: {
  initialActivities: Activity[]
}) {
  const isDesktop = useMediaQuery('(min-width: 768px)')
  const filtersApi = useActivityFilters()
  const activitiesApi = useActivities(initialActivities, filtersApi.filters)

  const [detailActivityId, setDetailActivityId] = useState<string | null>(null)
  const [formMode, setFormMode] = useState<'create' | 'edit' | null>(null)
  const [formActivityId, setFormActivityId] = useState<string | null>(null)
  const [deleteActivityId, setDeleteActivityId] = useState<string | null>(null)

  const activityById = useMemo(
    () => new Map(activitiesApi.activities.map((activity) => [activity.id, activity])),
    [activitiesApi.activities],
  )
  const detailActivity = detailActivityId
    ? (activityById.get(detailActivityId) ?? null)
    : null
  const formActivity = formActivityId ? (activityById.get(formActivityId) ?? null) : null
  const deletingActivity = deleteActivityId
    ? (activityById.get(deleteActivityId) ?? null)
    : null

  const openCreate = () => {
    setFormActivityId(null)
    setFormMode('create')
  }

  const openEdit = (activity: Activity) => {
    setDetailActivityId(null)
    setFormActivityId(activity.id)
    setFormMode('edit')
  }

  const closeForm = () => {
    setFormMode(null)
    setFormActivityId(null)
  }

  const submitForm = (values: ActivityFormValues) => {
    if (formMode === 'edit' && formActivity) {
      activitiesApi.updateActivity(formActivity.id, values, closeForm)
      return
    }
    activitiesApi.createActivity(values, closeForm)
  }

  const confirmDelete = () => {
    if (!deletingActivity) return
    activitiesApi.deleteActivity(deletingActivity.id, () => {
      setDeleteActivityId(null)
      setDetailActivityId(null)
    })
  }

  const list =
    activitiesApi.filteredActivities.length > 0 ? (
      isDesktop ? (
        <ActivitiesTable
          activities={activitiesApi.filteredActivities}
          onSelect={(activity) => setDetailActivityId(activity.id)}
          onEdit={openEdit}
          onDelete={(activity) => setDeleteActivityId(activity.id)}
          onToggleFavorite={activitiesApi.toggleFavorite}
          pending={activitiesApi.isPending}
        />
      ) : (
        <ActivitiesGrid
          activities={activitiesApi.filteredActivities}
          onSelect={(activity) => setDetailActivityId(activity.id)}
          onEdit={openEdit}
          onDelete={(activity) => setDeleteActivityId(activity.id)}
          onToggleFavorite={activitiesApi.toggleFavorite}
          pending={activitiesApi.isPending}
        />
      )
    ) : (
      <EmptyState
        icon={<SearchX className="h-10 w-10 text-slate-400" strokeWidth={1.5} />}
        title="No se encontraron actividades"
        description="Ajusta los filtros o crea una actividad nueva para este programa."
        primaryAction={
          <Button variant="ghost" onClick={filtersApi.resetFilters}>
            Resetear filtros
          </Button>
        }
      />
    )

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <header className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
              TEA Care
            </p>
            <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Actividades terapéuticas
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
              Biblioteca de intervención con métricas de uso, adherencia y favoritos.
            </p>
          </div>
          <Button onClick={openCreate} className="gap-2">
            <Plus className="h-4 w-4" aria-hidden />
            Crear actividad
          </Button>
        </header>

        <ActivitiesStats stats={activitiesApi.stats} />
        <ActivityChart activities={activitiesApi.activities} />

        <section className="space-y-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-950">Listado</h2>
              <p className="text-sm text-slate-500">
                {activitiesApi.filteredActivities.length} de{' '}
                {activitiesApi.activities.length} actividades
              </p>
            </div>
            <ActivitiesFilters
              filters={filtersApi.filters}
              activeCount={filtersApi.activeCount}
              onSearchChange={filtersApi.setSearch}
              onCategoryChange={filtersApi.setCategory}
              onDifficultyChange={filtersApi.setDifficulty}
              onFavoritesOnlyChange={filtersApi.setFavoritesOnly}
              onReset={filtersApi.resetFilters}
            />
          </div>
          {list}
        </section>
      </div>

      <ActivityOverlays
        detailActivity={detailActivity}
        formActivity={formActivity}
        mode={formMode}
        onCloseDetail={() => setDetailActivityId(null)}
        onCloseForm={closeForm}
        onSubmitForm={submitForm}
        onEdit={openEdit}
        onDelete={(activity) => setDeleteActivityId(activity.id)}
        onToggleFavorite={activitiesApi.toggleFavorite}
        pending={activitiesApi.isPending}
      />
      <DeleteActivityConfirm
        activity={deletingActivity}
        open={Boolean(deletingActivity)}
        onOpenChange={(open) => !open && setDeleteActivityId(null)}
        onConfirm={confirmDelete}
        pending={activitiesApi.isPending}
      />
    </main>
  )
}
