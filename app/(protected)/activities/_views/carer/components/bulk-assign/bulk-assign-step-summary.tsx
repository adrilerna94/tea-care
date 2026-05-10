'use client'

import type { CarerActivity } from '../../../../_shared/types'
import type { AssignedChild } from './types'

interface BulkAssignStepSummaryProps {
  allChildren: AssignedChild[]
  assignmentMap: Record<string, string[]>
  activities: CarerActivity[]
  isMobile?: boolean
}

const CATEGORY_COLORS: Record<string, { bg: string; color: string }> = {
  Autonomía: { bg: '#EEEDFE', color: '#3C3489' },
  'Higiene personal': { bg: '#E6F1FB', color: '#0C447C' },
  Higiene: { bg: '#E6F1FB', color: '#0C447C' },
  Vestirse: { bg: '#EAF3DE', color: '#27500A' },
  Alimentación: { bg: '#FAEEDA', color: '#633806' },
  Movilidad: { bg: '#FCEBEB', color: '#791F1F' },
  Comunicación: { bg: '#FCEBEB', color: '#791F1F' },
  'Tareas del hogar': { bg: '#EAF3DE', color: '#27500A' },
  Educación: { bg: '#FAEEDA', color: '#633806' },
  Social: { bg: '#FCEBEB', color: '#791F1F' },
}
const DEFAULT_COLOR = { bg: '#f1f5f9', color: '#475569' }

function getInitials(displayName: string) {
  const parts = displayName.trim().split(' ')
  return parts
    .slice(0, 2)
    .map((p) => p[0] ?? '')
    .join('')
    .toUpperCase()
}

export function BulkAssignStepSummary({
  allChildren,
  assignmentMap,
  activities,
  isMobile,
}: BulkAssignStepSummaryProps) {
  const newCount = allChildren.filter((c) => c.isNew).length
  const existingCount = allChildren.filter((c) => !c.isNew).length
  const totalActivities = Object.values(assignmentMap).reduce(
    (acc, ids) => acc + ids.length,
    0,
  )

  return (
    <div className="flex flex-col gap-4">
      {allChildren.map((child) => {
        const assignedIds = assignmentMap[child.id] ?? []
        const assignedActs = assignedIds
          .map((id) => activities.find((a) => a.activityId === id))
          .filter(Boolean) as CarerActivity[]

        return (
          <div
            key={child.id}
            className="rounded-xl border border-slate-100 bg-white shadow-sm overflow-hidden"
          >
            {/* Card header */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-50">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0"
                style={{ background: '#e0e7ff', color: '#3730a3' }}
              >
                {getInitials(child.displayName)}
              </div>
              <p className="text-sm font-semibold text-slate-800 flex-1 truncate">
                {child.displayName}
              </p>
              <span
                className="text-[10px] font-semibold rounded-full px-2 py-0.5 shrink-0"
                style={
                  child.isNew
                    ? { background: '#EEEDFE', color: '#3C3489' }
                    : { background: '#EAF3DE', color: '#27500A' }
                }
              >
                {child.isNew ? 'Nuevo' : 'Existente'}
              </span>
            </div>

            {/* Activity rows */}
            {assignedActs.length === 0 ? (
              <p className="px-4 py-3 text-xs text-slate-400">
                Sin actividades asignadas
              </p>
            ) : (
              <div className="flex flex-col divide-y divide-slate-50">
                {assignedActs.map((act) => {
                  const colors = CATEGORY_COLORS[act.categoryName] ?? DEFAULT_COLOR
                  return (
                    <div
                      key={act.activityId}
                      className={`flex items-center gap-3 px-4 py-2.5 ${isMobile ? '' : 'grid grid-cols-[1fr_auto]'}`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ background: colors.color }}
                          aria-hidden
                        />
                        <span className="text-sm text-slate-700 truncate">
                          {act.title}
                        </span>
                      </div>
                      {!isMobile && (
                        <span
                          className="text-[10px] font-medium rounded-full px-2 py-0.5 shrink-0"
                          style={{ background: colors.bg, color: colors.color }}
                        >
                          {act.categoryName}
                        </span>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        )
      })}

      {/* Footer totals */}
      <div className="rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 flex flex-wrap gap-4 text-sm text-slate-600">
        <span>
          <strong className="text-slate-900">{newCount}</strong> child
          {newCount !== 1 ? 'ren' : ''} nuevo{newCount !== 1 ? 's' : ''}
        </span>
        <span>
          <strong className="text-slate-900">{existingCount}</strong> existente
          {existingCount !== 1 ? 's' : ''}
        </span>
        <span>
          <strong className="text-slate-900">{totalActivities}</strong> actividad
          {totalActivities !== 1 ? 'es' : ''}
        </span>
      </div>
    </div>
  )
}
