'use client'

import { useMemo, useState } from 'react'
import { Button } from '@/components/ui/button'
import { mockActivities } from '../data'
import ActivitiesSearch from './activities-search'
import ActivitiesFilters from './activities-filters'
import ActivitiesTable from './activities-table'

export default function AdminActivitiesView() {
  const [search, setSearch] = useState('')

  const filteredActivities = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return mockActivities

    return mockActivities.filter((activity) =>
      `${activity.title} ${activity.category} ${activity.createdBy}`
        .toLowerCase()
        .includes(q),
    )
  }, [search])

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

        <Button type="button" className="w-full sm:w-auto">
          Crear actividad
        </Button>
      </div>

      <ActivitiesSearch value={search} onChange={setSearch} />
      <ActivitiesFilters />
      <ActivitiesTable activities={filteredActivities} />
    </div>
  )
}
