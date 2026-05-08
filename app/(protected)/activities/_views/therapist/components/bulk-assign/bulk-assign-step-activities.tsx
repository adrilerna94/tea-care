'use client'

import { ActivityCategoryIcon } from '../../../../components/activity-category-icon'
import type { TherapistActivityView } from '../../../../types'

interface StepActivitiesProps {
  activities: TherapistActivityView[]
  selectedActivityIds: Set<string>
  preselectedCount: number
  onToggle: (id: string) => void
}

export function BulkAssignStepActivities({
  activities,
  selectedActivityIds,
  preselectedCount,
  onToggle,
}: StepActivitiesProps) {
  const selectedCount = selectedActivityIds.size

  return (
    <div className="space-y-3">
      {preselectedCount > 0 && (
        <div className="rounded-lg bg-blue-50 border border-blue-200 px-3 py-2">
          <p className="text-xs text-blue-700">
            {preselectedCount} actividad{preselectedCount !== 1 ? 'es' : ''}{' '}
            preseleccionada
            {preselectedCount !== 1 ? 's' : ''} desde la tabla. Puedes añadir o quitar
            más.
          </p>
        </div>
      )}

      <div className="space-y-1">
        {activities.map((a) => {
          const isChecked = selectedActivityIds.has(a.activityId)
          const assignCount = a.carerAssignments.length
          return (
            <button
              key={a.activityId}
              type="button"
              onClick={() => onToggle(a.activityId)}
              className="w-full flex items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition-colors hover:bg-slate-50"
              style={
                isChecked
                  ? { borderColor: '#7c3aed', background: '#faf8ff' }
                  : { borderColor: 'var(--border)', background: 'var(--bg-white)' }
              }
            >
              <div
                className="w-4 h-4 rounded-[5px] border-2 flex items-center justify-center shrink-0 transition-colors"
                style={
                  isChecked
                    ? { borderColor: '#7c3aed', background: '#7c3aed' }
                    : { borderColor: '#cbd5e1', background: '#fff' }
                }
              >
                {isChecked && (
                  <svg
                    className="w-2.5 h-2.5 text-white"
                    viewBox="0 0 10 8"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden
                  >
                    <path
                      d="M1 4l3 3 5-6"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </div>

              <ActivityCategoryIcon categoryName={a.categoryName} size="sm" />

              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-[--text-primary] truncate">
                  {a.title}
                </p>
                <p className="text-xs text-[--text-muted]">
                  {a.categoryName}
                  {a.estimatedMinutes ? ` · ${a.estimatedMinutes} min` : ''}
                </p>
              </div>

              <span
                className="shrink-0 text-xs font-medium px-2 py-0.5 rounded-full"
                style={
                  assignCount > 0
                    ? { background: '#f1f5f9', color: '#64748b' }
                    : { background: '#f1f5f9', color: '#94a3b8' }
                }
              >
                {assignCount > 0
                  ? `${assignCount} asignado${assignCount !== 1 ? 's' : ''}`
                  : 'Sin asignar'}
              </span>
            </button>
          )
        })}
      </div>

      <p className="text-xs text-[--text-muted] text-right">
        {selectedCount} de {activities.length} seleccionada
        {activities.length !== 1 ? 's' : ''}
      </p>
    </div>
  )
}
