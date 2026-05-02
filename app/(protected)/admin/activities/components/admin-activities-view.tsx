'use client'

import { useDeferredValue, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { ClipboardList, SearchX } from 'lucide-react'
import type { ActivityAdminView, ActivityResponse, ActivityStep } from '../types'
import type { ActivityFormValues } from '../schemas/create-activity-schema'
import type { CategoryResponse } from '@/app/(protected)/admin/categories/data'
import { deleteActivity } from '../actions'
import { useMediaQuery } from '@/hooks/use-media-query'
import { EmptyState } from '@/components/ui/empty-state'
import { Button } from '@/components/ui/button'
import ActivitiesFilters from './activities-filters'
import ActivitiesTable from './activities-table'
import CreateActivityDialog from './create-activity-dialog'
import ActivitiesDrawer from './activities-drawer'
import DeleteActivityConfirm from './delete-activity-confirm'
import CreateActivityForm from './create-activity-form'
import CreateButton from '@/components/ui/create-button'

type FilterOption = { value: string; label: string }

type AdminActivitiesViewProps = {
  adminActivities: ActivityAdminView[]
  activities: ActivityResponse[]
  categoryOptions: CategoryResponse[]
}

function stepsToText(steps: ActivityStep[] | null | undefined): string | null {
  if (!steps?.length) return null
  return steps
    .slice()
    .sort((a, b) => a.step - b.step)
    .map((s) => s.description)
    .join('\n')
}

export default function AdminActivitiesView({
  adminActivities,
  activities,
  categoryOptions,
}: AdminActivitiesViewProps) {
  const router = useRouter()
  const isDesktop = useMediaQuery('(min-width: 768px)')

  const [search, setSearch] = useState('')
  const deferredSearch = useDeferredValue(search)
  const [categoryFilter, setCategoryFilter] = useState('')
  const [durationFilter, setDurationFilter] = useState('')

  const [dialogOpen, setDialogOpen] = useState(false)
  const [dialogMode, setDialogMode] = useState<'create' | 'edit'>('create')
  const [editingActivity, setEditingActivity] = useState<ActivityResponse | null>(null)

  const [deletingActivity, setDeletingActivity] = useState<ActivityAdminView | null>(null)
  const [deleteLoading, setDeleteLoading] = useState(false)
  const [deleteError, setDeleteError] = useState<string | null>(null)

  const categorySelectOptions = useMemo<FilterOption[]>(() => {
    const seen = new Set<string>()
    const opts: FilterOption[] = [{ value: '', label: 'Todas las categorías' }]
    for (const a of adminActivities) {
      if (a.categoryName && !seen.has(a.categoryName)) {
        seen.add(a.categoryName)
        opts.push({ value: a.categoryName, label: a.categoryName })
      }
    }
    return opts
  }, [adminActivities])

  const durationSelectOptions = useMemo<FilterOption[]>(() => {
    const seen = new Set<number>()
    const opts: FilterOption[] = [{ value: '', label: 'Cualquier duración' }]
    for (const a of adminActivities) {
      if (a.estimatedMinutes != null && !seen.has(a.estimatedMinutes)) {
        seen.add(a.estimatedMinutes)
        opts.push({
          value: String(a.estimatedMinutes),
          label: `${a.estimatedMinutes} min`,
        })
      }
    }
    return [opts[0], ...opts.slice(1).sort((a, b) => Number(a.value) - Number(b.value))]
  }, [adminActivities])

  const filteredActivities = useMemo(() => {
    let result = adminActivities
    const q = deferredSearch.trim().toLowerCase()
    if (q) {
      result = result.filter((a) =>
        `${a.title} ${a.categoryName ?? ''} ${a.createdByName ?? ''}`
          .toLowerCase()
          .includes(q),
      )
    }
    if (categoryFilter) {
      result = result.filter((a) => a.categoryName === categoryFilter)
    }
    if (durationFilter) {
      result = result.filter((a) => String(a.estimatedMinutes) === durationFilter)
    }
    return result
  }, [adminActivities, deferredSearch, categoryFilter, durationFilter])

  const hasFilters = search !== '' || categoryFilter !== '' || durationFilter !== ''

  const resetFilters = () => {
    setSearch('')
    setCategoryFilter('')
    setDurationFilter('')
  }

  const handleOpenCreate = () => {
    setDialogMode('create')
    setEditingActivity(null)
    setDialogOpen(true)
  }

  const handleOpenEdit = (adminView: ActivityAdminView) => {
    const full = activities.find((a) => a.id === adminView.activityId) ?? null
    setEditingActivity(full)
    setDialogMode('edit')
    setDialogOpen(true)
  }

  const handleCloseDialog = () => {
    setDialogOpen(false)
    setEditingActivity(null)
  }

  const handleOpenDelete = (activity: ActivityAdminView) => {
    setDeleteError(null)
    setDeletingActivity(activity)
  }

  const handleCloseDelete = () => {
    if (deleteLoading) return
    setDeletingActivity(null)
    setDeleteError(null)
  }

  const handleConfirmDelete = async () => {
    if (!deletingActivity) return
    setDeleteLoading(true)
    setDeleteError(null)
    const result = await deleteActivity(deletingActivity.activityId)
    setDeleteLoading(false)
    if (!result.success) {
      setDeleteError(result.globalError ?? 'No se pudo borrar la actividad')
      return
    }
    setDeletingActivity(null)
    router.refresh()
  }

  const formInitialValues: ActivityFormValues | undefined =
    dialogMode === 'edit' && editingActivity
      ? {
          categoryId: editingActivity.categoryId,
          title: editingActivity.title,
          objective: editingActivity.objective,
          fullDescription: editingActivity.fullDescription,
          steps: stepsToText(editingActivity.steps),
          materials: editingActivity.materials,
          estimatedMinutes: editingActivity.estimatedMinutes,
        }
      : undefined

  const formBody = (
    <CreateActivityForm
      key={editingActivity?.id ?? 'create'}
      mode={dialogMode}
      initialValues={formInitialValues}
      editingActivityId={editingActivity?.id}
      categoryOptions={categoryOptions}
      onSuccess={() => {
        handleCloseDialog()
        router.refresh()
      }}
      onCancel={handleCloseDialog}
    />
  )

  const listContent =
    filteredActivities.length === 0 && hasFilters ? (
      <EmptyState
        icon={<SearchX className="h-10 w-10 text-slate-400" strokeWidth={1.5} />}
        title="No se encontraron actividades"
        description="No hay resultados con los filtros aplicados. Prueba a ajustar la búsqueda."
        primaryAction={
          <Button variant="ghost" onClick={resetFilters}>
            Resetear filtros
          </Button>
        }
      />
    ) : filteredActivities.length === 0 ? (
      <EmptyState
        icon={<ClipboardList className="h-10 w-10 text-slate-400" strokeWidth={1.5} />}
        title="No hay actividades disponibles"
        description="Crea actividades para que los cuidadores y terapeutas puedan asignarlas."
        primaryAction={<Button onClick={handleOpenCreate}>Crear actividad</Button>}
      />
    ) : (
      <ActivitiesTable
        activities={filteredActivities}
        onEditActivity={handleOpenEdit}
        onDeleteActivity={handleOpenDelete}
      />
    )

  const overlayTitle = dialogMode === 'edit' ? 'Editar actividad' : undefined
  const overlayDescription =
    dialogMode === 'edit' ? 'Modifica los datos de la actividad.' : undefined

  return (
    <div className="space-y-6">
      <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
            Actividades
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Gestiona las actividades de la plataforma.
          </p>
        </div>

        <CreateButton label="Crear actividad" onClick={handleOpenCreate} />
      </div>

      <ActivitiesFilters
        search={search}
        category={categoryFilter}
        duration={durationFilter}
        categoryOptions={categorySelectOptions}
        durationOptions={durationSelectOptions}
        onSearchChange={setSearch}
        onCategoryChange={setCategoryFilter}
        onDurationChange={setDurationFilter}
      />
      {listContent}

      {isDesktop ? (
        <CreateActivityDialog
          open={dialogOpen}
          onOpenChange={(open) => {
            if (!open) handleCloseDialog()
          }}
          title={overlayTitle}
          description={overlayDescription}
        >
          {formBody}
        </CreateActivityDialog>
      ) : (
        <ActivitiesDrawer
          open={dialogOpen}
          onOpenChange={(open) => {
            if (!open) handleCloseDialog()
          }}
          title={overlayTitle}
          description={overlayDescription}
        >
          {formBody}
        </ActivitiesDrawer>
      )}

      <DeleteActivityConfirm
        open={Boolean(deletingActivity)}
        activity={deletingActivity}
        onClose={handleCloseDelete}
        onConfirm={handleConfirmDelete}
        loading={deleteLoading}
        error={deleteError}
      />
    </div>
  )
}
