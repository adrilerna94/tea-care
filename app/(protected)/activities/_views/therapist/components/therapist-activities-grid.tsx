import type { TherapistActivityView } from '../../../types'
import { TherapistActivityCard } from './therapist-activity-card'

interface TherapistActivitiesGridProps {
  activities: TherapistActivityView[]
  onSelect: (a: TherapistActivityView) => void
  onAssign: (a: TherapistActivityView) => void
  onEditAssign: (a: TherapistActivityView) => void
  onRemoveAssign: (a: TherapistActivityView) => void
  selectedActivityIds: Set<string>
  onToggleActivity: (id: string) => void
  onOpenBulkAssign: () => void
  onClearSelection: () => void
}

export function TherapistActivitiesGrid({
  activities,
  onSelect,
  onAssign,
  onEditAssign,
  onRemoveAssign,
  selectedActivityIds,
  onToggleActivity,
  onOpenBulkAssign,
  onClearSelection,
}: TherapistActivitiesGridProps) {
  const selectedCount = selectedActivityIds.size

  if (activities.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2 py-12 text-[--text-muted]">
        <p className="text-sm font-medium">No se encontraron actividades</p>
        <p className="text-xs">Ajusta los filtros para ver más resultados</p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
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
              Asignar
            </button>
            <button
              type="button"
              onClick={onClearSelection}
              className="text-sm text-white/70 hover:text-white transition-colors px-2 py-1.5 rounded-lg hover:bg-white/10"
            >
              Limpiar
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {activities.map((a) => (
          <TherapistActivityCard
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
      </div>
    </div>
  )
}
