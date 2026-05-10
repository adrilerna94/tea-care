'use client'

import { cn } from '@/components/ui/button'
import type { GroupedCarerActivity } from '../../../_shared/types'
import { CarerRow } from './carer-row'

export interface CarerTableProps {
  activities: GroupedCarerActivity[]
  onSelect: (a: GroupedCarerActivity) => void
  onRegister: (a: GroupedCarerActivity) => void
  onToggleFav: (id: string, current: boolean) => void
  className?: string
}

const COLUMNS: { key: string; label: string; width?: string }[] = [
  { key: 'title', label: 'Actividad', width: '20%' },
  { key: 'category', label: 'Categoría', width: '12%' },
  { key: 'therapist', label: 'Terapeuta', width: '14%' },
  { key: 'specialty', label: 'Especialidad', width: '12%' },
  { key: 'status', label: 'Estado', width: '10%' },
  { key: 'child', label: 'Children', width: '10%' },
  { key: 'progress', label: 'Progreso', width: '10%' },
  { key: 'lastLog', label: 'Último registro', width: '10%' },
  { key: 'fav', label: '★', width: '5%' },
  { key: 'actions', label: 'Acciones', width: '5%' },
]

export function CarerTable({
  activities,
  onSelect,
  onRegister,
  onToggleFav,
  className,
}: CarerTableProps) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm',
        className,
      )}
    >
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <colgroup>
            {COLUMNS.map((col) => (
              <col key={col.key} style={col.width ? { width: col.width } : undefined} />
            ))}
          </colgroup>
          <thead className="bg-slate-50">
            <tr className="text-sm text-slate-500">
              {COLUMNS.map((col) => (
                <th
                  key={col.key}
                  className={cn(
                    'px-3 py-3.5 font-medium md:px-4 md:py-4 lg:px-6',
                    col.key === 'fav' || col.key === 'actions' ? 'text-center' : '',
                  )}
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {activities.length === 0 ? (
              <tr className="border-t border-slate-100 text-sm text-slate-700">
                <td
                  colSpan={COLUMNS.length}
                  className="px-6 py-10 text-center text-slate-400"
                >
                  No hay actividades que coincidan con los filtros
                </td>
              </tr>
            ) : (
              activities.map((activity) => (
                <CarerRow
                  key={activity.activityId}
                  activity={activity}
                  onSelect={onSelect}
                  onRegister={onRegister}
                  onToggleFav={onToggleFav}
                />
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
