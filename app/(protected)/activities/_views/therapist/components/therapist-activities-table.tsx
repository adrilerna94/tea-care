import type { TherapistActivityView } from '../../../types'
import { TherapistActivityRow } from './therapist-activity-row'

interface TherapistActivitiesTableProps {
  activities: TherapistActivityView[]
  onSelect: (a: TherapistActivityView) => void
}

const HEADERS = [
  { label: 'Actividad', width: 'auto' },
  { label: 'Categoría', width: '120px' },
  { label: 'Asignadas', width: '90px' },
  { label: 'Progreso', width: '180px' },
  { label: 'Estado', width: '130px' },
  { label: 'Completadas', width: '110px' },
  { label: 'Creada', width: '100px' },
  { label: 'Acción', width: '60px' },
]

export function TherapistActivitiesTable({
  activities,
  onSelect,
}: TherapistActivitiesTableProps) {
  return (
    <div className="rounded-xl border border-[--border] overflow-hidden bg-[--bg-white]">
      <table className="w-full">
        <thead className="bg-slate-50 border-b border-[--border]">
          <tr>
            {HEADERS.map((h) => (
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
            <TherapistActivityRow key={a.activityId} activity={a} onSelect={onSelect} />
          ))}
          {activities.length === 0 && (
            <tr>
              <td
                colSpan={HEADERS.length}
                className="py-12 text-center text-sm text-[--text-muted]"
              >
                No se encontraron actividades
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
