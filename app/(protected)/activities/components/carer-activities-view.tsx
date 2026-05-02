'use client'

import { useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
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

  const [statuses, setStatuses] = useState<Record<number, string>>({})
  const [favorites, setFavorites] = useState<number[]>([])
  const [filter, setFilter] = useState<'all' | 'solo' | 'ayuda' | 'no' | 'fav'>('all')

  // 🔥 cargar datos
  useEffect(() => {
    const storedLogs = JSON.parse(localStorage.getItem('activityLogs') || '{}')
    const storedFavs = JSON.parse(localStorage.getItem('favorites') || '[]')

    const formatted: Record<number, string> = {}

    Object.keys(storedLogs).forEach((id) => {
      formatted[Number(id)] = storedLogs[id].status
    })

    setStatuses(formatted)
    setFavorites(storedFavs)
  }, [])

  // 🔥 toggle favorito
  const toggleFavorite = (id: number) => {
    let updated

    if (favorites.includes(id)) {
      updated = favorites.filter((fav) => fav !== id)
    } else {
      updated = [...favorites, id]
    }

    setFavorites(updated)
    localStorage.setItem('favorites', JSON.stringify(updated))
  }

  // TODO: replace with real API data
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const mockActivities: any[] = []

  const categories = ['all', ...new Set(mockActivities.map((a) => a.category))]

  // 🔥 filtro final
  const filteredActivities = mockActivities.filter((activity) => {
    const matchSearch = activity.title.toLowerCase().includes(search.toLowerCase())
    const matchCategory = category === 'all' || activity.category === category

    const status = statuses[activity.id]

    const matchFilter =
      filter === 'all' ||
      (filter === 'fav' && favorites.includes(activity.id)) ||
      (filter !== 'fav' && status === filter)

    return matchSearch && matchCategory && matchFilter
  })

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
          Actividades
        </h1>

        <p className="text-sm text-slate-500 mt-1">
          Explora las actividades disponibles.
        </p>
      </div>

      {/* TABS */}
      <div className="flex gap-4 text-sm border-b pb-2">
        {[
          { key: 'all', label: 'Todos' },
          { key: 'solo', label: 'Completados' },
          { key: 'ayuda', label: 'Con ayuda' },
          { key: 'no', label: 'No completados' },
          { key: 'fav', label: 'Favoritos ⭐' },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setFilter(tab.key as any)}
            className={`pb-1 ${
              filter === tab.key
                ? 'border-b-2 border-blue-500 font-semibold text-blue-600'
                : 'text-slate-500'
            }`}
          >
            {tab.label}
          </button>
        ))}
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
              {/* IMAGEN */}
              <div className="h-40 w-full bg-slate-100">
                <img
                  src={activity.imageUrl || '/placeholder.png'}
                  alt={activity.title}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* CONTENIDO */}
              <div className="p-4 flex items-start justify-between">
                {/* TEXTO */}
                <div>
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

                {/* ⭐ FAVORITO */}
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    toggleFavorite(activity.id)
                  }}
                  className={`text-lg mt-1 ${
                    favorites.includes(activity.id) ? 'text-yellow-500' : 'text-slate-400'
                  }`}
                >
                  {favorites.includes(activity.id) ? '⭐' : '☆'}
                </button>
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
