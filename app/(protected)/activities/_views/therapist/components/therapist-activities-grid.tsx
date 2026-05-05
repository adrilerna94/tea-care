import type { TherapistActivityView } from '../../../types'
import { TherapistActivityCard } from './therapist-activity-card'

interface TherapistActivitiesGridProps {
  activities: TherapistActivityView[]
  onSelect: (a: TherapistActivityView) => void
}

export function TherapistActivitiesGrid({
  activities,
  onSelect,
}: TherapistActivitiesGridProps) {
  if (activities.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2 py-12 text-[--text-muted]">
        <p className="text-sm font-medium">No se encontraron actividades</p>
        <p className="text-xs">Ajusta los filtros para ver más resultados</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {activities.map((a) => (
        <TherapistActivityCard key={a.activityId} activity={a} onSelect={onSelect} />
      ))}
    </div>
  )
}
