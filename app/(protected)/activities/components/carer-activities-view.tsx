'use client'

import { useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import { mockActivities } from '../../admin/activities/data'

import {
  FormSelect,
  FormSelectContent,
  FormSelectItem,
  FormSelectTrigger,
  FormSelectValue,
} from '@/components/ui/select'

export default function CarerActivitiesView() {
  const router = useRouter()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')

  // 🔥 estado REAL (sustituye mock)
  const [statuses, setStatuses] = useState<Record<number, string>>({})

  // 🔥 cargar desde localStorage
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('activityLogs') || '{}')

    const formatted: Record<number, string> = {}

    Object.keys(stored).forEach((id) => {
      formatted[Number(id)] = stored[id].status
    })

    setStatuses(formatted)
  }, [])

  const categories = ['all', ...new Set(mockActivities.map((a) => a.category))]

  const filteredActivities = mockActivities.filter((activity) => {
    const matchSearch = activity.title.toLowerCase().includes(search.toLowerCase())
    const matchCategory = category === 'all' || activity.category === category
    return matchSearch && matchCategory
  })

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
            Actividades
          </h1>

          <p className="text-sm text-slate-500 mt-1">
            Explora las actividades disponibles.
          </p>
        </div>
      </div>

      {/* FILTROS */}
      <div className="flex flex-col gap-4 sm:flex-row">
        {/* BUSCADOR */}
        <input
          type="text"
          placeholder="Buscar actividades..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border px-4 py-2"
        />

        {/* SELECT */}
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
              {/* Imagen */}
              <div className="h-40 w-full bg-slate-100">
                <img
                  src={activity.imageUrl || '/placeholder.png'}
                  alt={activity.title}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Contenido */}
              <div className="p-4">
                {/* 🔥 STATUS REAL */}
                {statuses[activity.id] && (
                  <span
                    className={`inline-block text-xs px-2 py-1 rounded-full mb-2 ${
                      statuses[activity.id] === 'solo'
                        ? 'bg-green-100 text-green-700'
                        : statuses[activity.id] === 'ayuda'
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {statuses[activity.id] === 'solo'
                      ? 'Completado'
                      : statuses[activity.id] === 'ayuda'
                        ? 'Con ayuda'
                        : 'No completado'}
                  </span>
                )}

                <h3 className="font-semibold text-slate-900">{activity.title}</h3>

                <p className="text-sm text-slate-500 mt-1">{activity.category}</p>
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
