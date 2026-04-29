'use client'

import { useMemo, useState } from 'react'
import { Button } from '@/components/ui/button'
import { mockActivities } from '../data'
import type { Activity } from '../types'
import type { CreateActivityFormValues } from '../schemas/create-activity-schema'
import ActivitiesSearch from './activities-search'
import ActivitiesFilters from './activities-filters'
import ActivitiesTable from './activities-table'
import CreateActivityDialog from './create-activity-dialog'
import DeleteActivityConfirm from './delete-activity-confirm'

export default function AdminActivitiesView() {
  const [activities, setActivities] = useState<Activity[]>(mockActivities)
  const [search, setSearch] = useState('')

  const [dialogOpen, setDialogOpen] = useState(false)
  const [dialogMode, setDialogMode] = useState<'create' | 'edit'>('create')
  const [editingActivity, setEditingActivity] = useState<Activity | null>(null)

  const [deletingActivity, setDeletingActivity] = useState<Activity | null>(null)

  const filteredActivities = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return activities

    return activities.filter((activity) =>
      `${activity.title} ${activity.category} ${activity.createdBy}`
        .toLowerCase()
        .includes(q),
    )
  }, [activities, search])

  const handleOpenCreate = () => {
    setDialogMode('create')
    setEditingActivity(null)
    setDialogOpen(true)
  }

  const handleOpenEdit = (activity: Activity) => {
    setDialogMode('edit')
    setEditingActivity(activity)
    setDialogOpen(true)
  }

  const handleCloseDialog = () => {
    setDialogOpen(false)
    setEditingActivity(null)
  }

  const handleSubmitActivity = (values: CreateActivityFormValues) => {
    if (dialogMode === 'create') {
      const nextId =
        activities.length > 0
          ? Math.max(...activities.map((activity) => activity.id)) + 1
          : 1

      const newActivity: Activity = {
        id: nextId,
        title: values.title,
        category: values.category,
        createdBy: 'admin',
        favoritesCount: 0,
        imageUrl: values.imageUrl || null,
        objective: values.objective || '',
        materials: values.materials || '',
        steps: values.steps || '',
      }

      setActivities((prev) => [newActivity, ...prev])
    } else if (editingActivity) {
      setActivities((prev) =>
        prev.map((activity) =>
          activity.id === editingActivity.id
            ? {
                ...activity,
                title: values.title,
                category: values.category,
                imageUrl: values.imageUrl || null,
                objective: values.objective || '',
                materials: values.materials || '',
                steps: values.steps || '',
              }
            : activity,
        ),
      )
    }

    handleCloseDialog()
  }

  const handleOpenDelete = (activity: Activity) => {
    setDeletingActivity(activity)
  }

  const handleCloseDelete = () => {
    setDeletingActivity(null)
  }

  const handleConfirmDelete = () => {
    if (!deletingActivity) return

    setActivities((prev) =>
      prev.filter((activity) => activity.id !== deletingActivity.id),
    )
    setDeletingActivity(null)
  }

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

        <Button type="button" className="w-full sm:w-auto" onClick={handleOpenCreate}>
          Crear actividad
        </Button>
      </div>

      <ActivitiesSearch value={search} onChange={setSearch} />
      <ActivitiesFilters />
      <ActivitiesTable
        activities={filteredActivities}
        onEditActivity={handleOpenEdit}
        onDeleteActivity={handleOpenDelete}
      />

      <CreateActivityDialog
        open={dialogOpen}
        mode={dialogMode}
        activity={editingActivity}
        onClose={handleCloseDialog}
        onSubmit={handleSubmitActivity}
      />

      <DeleteActivityConfirm
        open={Boolean(deletingActivity)}
        activity={deletingActivity}
        onClose={handleCloseDelete}
        onConfirm={handleConfirmDelete}
      />
    </div>
  )
}
