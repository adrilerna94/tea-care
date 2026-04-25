'use client'

import { useRouter } from 'next/navigation'
import { mockActivities } from '../../admin/activities/data'

export default function CarerActivitiesView() {
  const router = useRouter()

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Actividades</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockActivities.map((activity) => (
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
              <h3 className="font-semibold text-slate-900">{activity.title}</h3>

              <p className="text-sm text-slate-500 mt-1">{activity.category}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
