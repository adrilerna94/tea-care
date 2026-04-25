'use client'

import { Pencil, Trash2, Image as ImageIcon, Star } from 'lucide-react'
import type { Activity } from '../types'

type ActivitiesTableProps = {
  activities: Activity[]
  onEditActivity?: (activity: Activity) => void
  onDeleteActivity?: (activity: Activity) => void
}

export default function ActivitiesTable({
  activities,
  onEditActivity,
  onDeleteActivity,
}: ActivitiesTableProps) {
  return (
    <>
      <div className="min-w-0 max-w-full space-y-3 md:hidden">
        {activities.map((activity) => (
          <article
            key={activity.id}
            className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm ring-1 ring-slate-900/[0.03]"
          >
            <div className="p-5 pb-4">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                    {activity.imageUrl ? (
                      <img
                        src={activity.imageUrl}
                        alt={activity.title}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <ImageIcon
                        className="h-5 w-5 text-slate-400"
                        strokeWidth={2}
                        aria-hidden
                      />
                    )}
                  </div>

                  <dl className="space-y-3">
                    <div>
                      <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.06em] text-slate-400">
                        Título
                      </dt>
                      <dd className="mt-0.5 text-[1.0625rem] font-semibold leading-snug tracking-tight text-slate-900">
                        {activity.title}
                      </dd>
                    </div>

                    <div>
                      <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.06em] text-slate-400">
                        Categoría
                      </dt>
                      <dd className="mt-0.5 text-sm text-slate-600">
                        {activity.category}
                      </dd>
                    </div>

                    <div>
                      <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.06em] text-slate-400">
                        Creado por
                      </dt>
                      <dd className="mt-0.5 text-sm text-slate-600">
                        {activity.createdBy}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200/90 bg-slate-50 text-slate-700 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
                    aria-label="Editar actividad"
                    onClick={() => onEditActivity?.(activity)}
                  >
                    <Pencil className="h-5 w-5 shrink-0" strokeWidth={2} aria-hidden />
                  </button>
                  <button
                    type="button"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-red-200/80 bg-red-50 text-red-600 transition hover:bg-red-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300"
                    aria-label="Borrar actividad"
                    onClick={() => onDeleteActivity?.(activity)}
                  >
                    <Trash2 className="h-5 w-5 shrink-0" strokeWidth={2} aria-hidden />
                  </button>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-slate-100/90 bg-slate-50/40 px-5 py-3.5">
              <p className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-0.5 text-sm">
                <span className="shrink-0 text-[0.6875rem] font-semibold uppercase tracking-[0.06em] text-slate-400">
                  Favorito
                </span>
                <span className="min-w-0 font-medium text-slate-800">
                  {activity.isFavorite ? 'Sí' : 'No'}
                </span>
              </p>

              {activity.isFavorite && (
                <Star className="h-4 w-4 fill-current text-amber-500" strokeWidth={2} />
              )}
            </div>
          </article>
        ))}
      </div>

      <div className="hidden min-w-0 max-w-full md:block">
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-hidden">
            <table className="w-full table-fixed text-left">
              <colgroup>
                <col style={{ width: '12%' }} />
                <col style={{ width: '24%' }} />
                <col style={{ width: '20%' }} />
                <col style={{ width: '14%' }} />
                <col style={{ width: '15%' }} />
                <col style={{ width: '15%' }} />
              </colgroup>

              <thead className="bg-slate-50">
                <tr className="text-sm text-slate-500">
                  <th className="px-3 py-3.5 font-medium md:px-4 md:py-4 lg:px-6">
                    Imagen
                  </th>
                  <th className="px-3 py-3.5 font-medium md:px-4 md:py-4 lg:px-6">
                    Título
                  </th>
                  <th className="px-3 py-3.5 font-medium md:px-4 md:py-4 lg:px-6">
                    Categoría
                  </th>
                  <th className="px-3 py-3.5 font-medium md:px-4 md:py-4 lg:px-6">
                    Favorito
                  </th>
                  <th className="px-3 py-3.5 font-medium md:px-4 md:py-4 lg:px-6">
                    Creado por
                  </th>
                  <th className="px-2 py-3.5 text-center font-medium md:py-4 lg:px-3">
                    Acciones
                  </th>
                </tr>
              </thead>

              <tbody>
                {activities.map((activity) => (
                  <tr
                    key={activity.id}
                    className="border-t border-slate-100 text-sm text-slate-700"
                  >
                    <td className="px-3 py-3.5 md:px-4 md:py-4 lg:px-6">
                      <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-slate-50">
                        {activity.imageUrl ? (
                          <img
                            src={activity.imageUrl}
                            alt={activity.title}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <ImageIcon
                            className="h-5 w-5 text-slate-400"
                            strokeWidth={2}
                            aria-hidden
                          />
                        )}
                      </div>
                    </td>

                    <td className="px-3 py-3.5 font-medium text-slate-900 md:px-4 md:py-4 lg:px-6">
                      <span className="block truncate" title={activity.title}>
                        {activity.title}
                      </span>
                    </td>

                    <td className="px-3 py-3.5 md:px-4 md:py-4 lg:px-6">
                      <span className="block truncate" title={activity.category}>
                        {activity.category}
                      </span>
                    </td>

                    <td className="px-3 py-3.5 md:px-4 md:py-4 lg:px-6">
                      <div className="flex items-center gap-2">
                        <span>{activity.isFavorite ? 'Sí' : 'No'}</span>
                        {activity.isFavorite && (
                          <Star
                            className="h-4 w-4 fill-current text-amber-500"
                            strokeWidth={2}
                          />
                        )}
                      </div>
                    </td>

                    <td className="px-3 py-3.5 md:px-4 md:py-4 lg:px-6">
                      <span className="block truncate" title={activity.createdBy}>
                        {activity.createdBy}
                      </span>
                    </td>

                    <td className="px-2 py-3.5 text-center md:py-4 lg:px-3">
                      <div className="flex flex-nowrap items-center justify-center gap-1.5">
                        <button
                          type="button"
                          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200/90 bg-slate-50 text-slate-700 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
                          aria-label="Editar actividad"
                          onClick={() => onEditActivity?.(activity)}
                        >
                          <Pencil
                            className="h-4 w-4 shrink-0"
                            strokeWidth={2}
                            aria-hidden
                          />
                        </button>
                        <button
                          type="button"
                          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-red-200/80 bg-red-50 text-red-600 transition hover:bg-red-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300"
                          aria-label="Borrar actividad"
                          onClick={() => onDeleteActivity?.(activity)}
                        >
                          <Trash2
                            className="h-4 w-4 shrink-0"
                            strokeWidth={2}
                            aria-hidden
                          />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  )
}
