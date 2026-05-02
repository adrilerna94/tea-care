'use client'

import { Pencil, Trash2 } from 'lucide-react'
import { Table, type ColumnDef } from '@/components/ui/table'
import { EditButton } from '@/components/ui/edit-button'
import { DeleteButton } from '@/components/ui/delete-button'
import type { ActivityAdminView } from '../types'

type ActivityAdminRow = ActivityAdminView & { id: string }

type ActivitiesTableProps = {
  activities: ActivityAdminView[]
  onEditActivity?: (activity: ActivityAdminView) => void
  onDeleteActivity?: (activity: ActivityAdminView) => void
}

const columns: ColumnDef<ActivityAdminRow>[] = [
  {
    key: 'title',
    header: 'Título',
    width: '18%',
    render: (row) => (
      <span className="block truncate font-medium text-slate-900" title={row.title}>
        {row.title}
      </span>
    ),
  },
  {
    key: 'description',
    header: 'Descripción',
    width: '26%',
    render: (row) => (
      <div className="flex flex-col">
        <span className="break-words whitespace-normal text-sm text-slate-600">
          {row.description ?? '—'}
        </span>
      </div>
    ),
  },
  {
    key: 'categoryName',
    header: 'Categoría',
    width: '14%',
    render: (row) => (
      <span className="block truncate" title={row.categoryName ?? undefined}>
        {row.categoryName ?? '—'}
      </span>
    ),
  },
  {
    key: 'estimatedMinutes',
    header: 'Tiempo',
    width: '10%',
    render: (row) => (
      <span>
        {row.estimatedMinutes != null ? `${row.estimatedMinutes} minutos` : '—'}
      </span>
    ),
  },
  {
    key: 'createdByName',
    header: 'Creado por',
    width: '17%',
    render: (row) => {
      const name = row.createdByName ?? row.createdBy ?? '—'
      return (
        <span className="block truncate" title={name}>
          {name}
        </span>
      )
    },
  },
]

export default function ActivitiesTable({
  activities,
  onEditActivity,
  onDeleteActivity,
}: ActivitiesTableProps) {
  const rows: ActivityAdminRow[] = activities.map((a) => ({ ...a, id: a.activityId }))

  return (
    <>
      {/* Mobile cards */}
      <div className="min-w-0 max-w-full space-y-3 md:hidden">
        {activities.map((activity) => (
          <article
            key={activity.activityId}
            className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm ring-1 ring-slate-900/[0.03]"
          >
            <div className="p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0 flex-1 space-y-3">
                  <dl className="space-y-3">
                    <div>
                      <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.06em] text-slate-400">
                        Título
                      </dt>
                      <dd className="mt-0.5 text-[1.0625rem] font-semibold leading-snug tracking-tight text-slate-900">
                        {activity.title}
                      </dd>
                    </div>

                    {activity.description && (
                      <div>
                        <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.06em] text-slate-400">
                          Descripción
                        </dt>
                        <dd className="mt-0.5 break-words whitespace-normal text-sm text-slate-600">
                          {activity.description}
                        </dd>
                      </div>
                    )}

                    <div>
                      <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.06em] text-slate-400">
                        Categoría
                      </dt>
                      <dd className="mt-0.5 text-sm text-slate-600">
                        {activity.categoryName ?? '—'}
                      </dd>
                    </div>

                    <div>
                      <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.06em] text-slate-400">
                        Creado por
                      </dt>
                      <dd className="mt-0.5 text-sm text-slate-600">
                        {activity.createdByName ?? activity.createdBy ?? '—'}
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

            <div className="flex items-center border-t border-slate-100/90 bg-slate-50/40 px-5 py-3.5">
              <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.06em] text-slate-400">
                Tiempo&nbsp;
              </span>
              <span className="font-medium text-slate-800">
                {activity.estimatedMinutes != null
                  ? `${activity.estimatedMinutes} minutos`
                  : '—'}
              </span>
            </div>
          </article>
        ))}
      </div>

      {/* Desktop table */}
      <div className="hidden md:block">
        <Table
          data={rows}
          columns={columns}
          actions={(row) => (
            <>
              <EditButton
                size="sm"
                ariaLabel="Editar actividad"
                onClick={() => onEditActivity?.({ ...row })}
              />
              <DeleteButton
                size="sm"
                ariaLabel="Borrar actividad"
                onClick={() => onDeleteActivity?.({ ...row })}
              />
            </>
          )}
          actionsColumnWidth="15%"
          emptyMessage="No hay actividades"
        />
      </div>
    </>
  )
}
