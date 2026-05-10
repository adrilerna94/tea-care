'use client'

import { useRef, useEffect } from 'react'
import type { TherapistActivityView } from '../../../types'
import { TherapistActivityRow } from './therapist-activity-row'

interface TherapistActivitiesTableProps {
  activities: TherapistActivityView[]
  onSelect: (a: TherapistActivityView) => void
  onAssign: (a: TherapistActivityView) => void
  onEditAssign: (a: TherapistActivityView) => void
  onRemoveAssign: (a: TherapistActivityView) => void
  selectedActivityIds: Set<string>
  onToggleActivity: (id: string) => void
  onToggleAll: () => void
  isAllSelected: boolean
  isIndeterminate: boolean
  onOpenBulkAssign: () => void
  onClearSelection: () => void
}

const DATA_HEADERS = [
  { label: 'Actividad', width: 'auto' },
  { label: 'Categoría', width: '120px' },
  { label: 'Asignadas', width: '90px' },
  { label: 'Progreso', width: '180px' },
  { label: 'Estado', width: '130px' },
  { label: 'Completadas', width: '110px' },
  { label: 'Creada', width: '100px' },
  { label: 'Acciones', width: '140px' },
]

function GlobalCheckbox({
  isAllSelected,
  isIndeterminate,
  onToggleAll,
}: {
  isAllSelected: boolean
  isIndeterminate: boolean
  onToggleAll: () => void
}) {
  const ref = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (ref.current) {
      ref.current.indeterminate = isIndeterminate
    }
  }, [isIndeterminate])

  return (
    <input
      ref={ref}
      type="checkbox"
      checked={isAllSelected}
      onChange={onToggleAll}
      className="w-4 h-4 rounded-[5px] cursor-pointer"
      style={{ accentColor: '#7c3aed' }}
      aria-label="Seleccionar todas las actividades"
    />
  )
}

export function TherapistActivitiesTable({
  activities,
  onSelect,
  onAssign,
  onEditAssign,
  onRemoveAssign,
  selectedActivityIds,
  onToggleActivity,
  onToggleAll,
  isAllSelected,
  isIndeterminate,
  onOpenBulkAssign,
  onClearSelection,
}: TherapistActivitiesTableProps) {
  const selectedCount = selectedActivityIds.size

  return (
    <div className="space-y-2">
      {/* Bulk action bar */}
      {selectedCount > 0 && (
        <div
          className="flex items-center justify-between gap-3 px-4 py-2.5 text-white animate-in slide-in-from-top-2 duration-200"
          style={{ background: '#12172B', borderRadius: '14px' }}
        >
          <span className="text-sm font-medium">
            {selectedCount} actividad{selectedCount !== 1 ? 'es' : ''} seleccionada
            {selectedCount !== 1 ? 's' : ''}
          </span>
          <div className="flex items-center gap-2">
            <div className="w-px h-4 bg-white/20" />
            <button
              type="button"
              onClick={onOpenBulkAssign}
              className="text-sm font-semibold px-3 py-1.5 rounded-lg transition-opacity hover:opacity-90"
              style={{ background: '#7c3aed' }}
            >
              Asignar seleccionadas
            </button>
            <button
              type="button"
              onClick={onClearSelection}
              className="text-sm text-white/70 hover:text-white transition-colors px-2 py-1.5 rounded-lg hover:bg-white/10"
            >
              Limpiar selección
            </button>
          </div>
        </div>
      )}

      <div className="rounded-xl border border-[--border] overflow-hidden bg-[--bg-white]">
        <table className="w-full">
          <thead className="bg-slate-50 border-b border-[--border]">
            <tr>
              <th className="px-3 py-3 w-10">
                <GlobalCheckbox
                  isAllSelected={isAllSelected}
                  isIndeterminate={isIndeterminate}
                  onToggleAll={onToggleAll}
                />
              </th>
              {DATA_HEADERS.map((h) => (
                <th
                  key={h.label}
                  className="text-xs uppercase tracking-wide text-[--text-muted] px-4 py-3 text-left font-medium"
                  style={h.width !== 'auto' ? { width: h.width } : undefined}
                >
                  {h.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[--border]">
            {activities.map((a) => (
              <TherapistActivityRow
                key={a.activityId}
                activity={a}
                onSelect={onSelect}
                onAssign={onAssign}
                onEditAssign={onEditAssign}
                onRemoveAssign={onRemoveAssign}
                isSelected={selectedActivityIds.has(a.activityId)}
                onToggleSelect={() => onToggleActivity(a.activityId)}
              />
            ))}
            {activities.length === 0 && (
              <tr>
                <td
                  colSpan={DATA_HEADERS.length + 1}
                  className="py-12 text-center text-sm text-[--text-muted]"
                >
                  No se encontraron actividades
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
