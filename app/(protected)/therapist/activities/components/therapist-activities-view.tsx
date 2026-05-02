'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import {
  FormSelect,
  FormSelectContent,
  FormSelectItem,
  FormSelectTrigger,
  FormSelectValue,
} from '@/components/ui/select'

export default function TherapistActivitiesView() {
  const router = useRouter()

  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')

  // TODO: replace with real API data
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const mockActivities: any[] = []

  const categories = ['all', ...new Set(mockActivities.map((a) => a.category))]

  const filteredActivities = mockActivities.filter((activity) => {
    const matchSearch = activity.title.toLowerCase().includes(search.toLowerCase())
    const matchCategory = category === 'all' || activity.category === category
    return matchSearch && matchCategory
  })

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
            Mis actividades
          </h1>

          <p className="text-sm text-slate-500 mt-1">
            Gestiona las actividades creadas por el terapeuta.
          </p>
        </div>

        <button
          onClick={() => router.push('/admin/activities/new')}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          Crear actividad
        </button>
      </div>

      {/* FILTROS */}
      <div className="flex flex-col gap-4 sm:flex-row">
        <input
          type="text"
          placeholder="Buscar actividades..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border px-4 py-2"
        />

        <div className="w-full sm:w-64">
          <FormSelect value={category} onValueChange={(value) => setCategory(value)}>
            <FormSelectTrigger>
              <FormSelectValue placeholder="Todas las categorías" />
            </FormSelectTrigger>

            <FormSelectContent>
              {categories.map((cat) => (
                <FormSelectItem key={cat} value={cat}>
                  {cat === 'all' ? 'Todas las categorías' : cat}
                </FormSelectItem>
              ))}
            </FormSelectContent>
          </FormSelect>
        </div>
      </div>

      {/* GRID */}
      {filteredActivities.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredActivities.map((activity) => (
            <div
              key={activity.id}
              onClick={() => router.push(`/activities/${activity.id}`)}
              className="cursor-pointer rounded-xl border bg-white shadow-sm overflow-hidden hover:shadow-md transition"
            >
              <div className="h-40 w-full bg-slate-100">
                <img
                  src={activity.imageUrl || '/placeholder.png'}
                  alt={activity.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-4 space-y-2">
                <h3 className="font-semibold text-slate-900">{activity.title}</h3>

                <p className="text-sm text-slate-500">{activity.category}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-sm text-slate-500">No se encontraron actividades.</p>
      )}
    </div>
  )
}
