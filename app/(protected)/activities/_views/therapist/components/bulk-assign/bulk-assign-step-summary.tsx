'use client'

import { memo, useMemo } from 'react'
import { UserRound, Baby } from 'lucide-react'
import { ActivityCategoryIcon } from '../../../../components/activity-category-icon'
import type {
  TherapistActivityView,
  CarerWithChildren,
  BulkAssignmentMap,
} from '../../../../types'

interface StepSummaryProps {
  selectedActivities: TherapistActivityView[]
  carers: CarerWithChildren[]
  assignmentMap: BulkAssignmentMap
  isMobile?: boolean
}

export const BulkAssignStepSummary = memo(function BulkAssignStepSummary({
  selectedActivities,
  carers,
  assignmentMap,
  isMobile,
}: StepSummaryProps) {
  const carerMap = useMemo(() => {
    const map = new Map<string, CarerWithChildren>()
    carers.forEach((c) => map.set(c.carerId, c))
    return map
  }, [carers])

  const childMap = useMemo(() => {
    const map = new Map<string, string>()
    carers.forEach((c) =>
      c.children.forEach((ch) => map.set(ch.childId, ch.childFullName)),
    )
    return map
  }, [carers])

  const { totalCreated, totalUpdated } = useMemo(() => {
    let created = 0
    let updated = 0
    selectedActivities.forEach((activity) => {
      const activityMap = assignmentMap[activity.activityId] ?? {}
      Object.entries(activityMap).forEach(([carerId, children]) => {
        children.forEach(() => {
          const isExisting = activity.carerAssignments.some((a) => a.carerId === carerId)
          if (isExisting) updated++
          else created++
        })
      })
    })
    return { totalCreated: created, totalUpdated: updated }
  }, [selectedActivities, assignmentMap])

  const activityRows = useMemo(() => {
    return selectedActivities
      .map((activity) => {
        const activityMap = assignmentMap[activity.activityId] ?? {}
        const rows: Array<{
          carerId: string
          carerFullName: string
          childId: string
          childFullName: string
          isNew: boolean
        }> = []
        Object.entries(activityMap).forEach(([carerId, children]) => {
          const carer = carerMap.get(carerId)
          const isExisting = activity.carerAssignments.some((a) => a.carerId === carerId)
          children.forEach((childId) => {
            rows.push({
              carerId,
              carerFullName: carer?.carerFullName ?? carerId,
              childId,
              childFullName: childMap.get(childId) ?? childId,
              isNew: !isExisting,
            })
          })
        })
        return { activity, rows }
      })
      .filter(({ rows }) => rows.length > 0)
  }, [selectedActivities, assignmentMap, carerMap, childMap])

  const footer = (
    <div className="rounded-lg bg-slate-50 border border-[--border] px-4 py-3 text-sm text-[--text-secondary]">
      <span className="font-medium text-[--text-primary]">
        Se crearán {totalCreated} asignación{totalCreated !== 1 ? 'es' : ''} nueva
        {totalCreated !== 1 ? 's' : ''}
      </span>
      {totalUpdated > 0 && <span> y se actualizarán {totalUpdated}</span>}
    </div>
  )

  if (isMobile) {
    return (
      <div className="space-y-4">
        {activityRows.map(({ activity, rows }) => (
          <div
            key={activity.activityId}
            className="rounded-xl border border-[--border] overflow-hidden"
          >
            {/* Activity header */}
            <div className="flex items-center gap-3 px-4 py-3 bg-slate-50 border-b border-[--border]">
              <ActivityCategoryIcon categoryName={activity.categoryName} size="sm" />
              <p className="text-sm font-semibold text-[--text-primary] truncate flex-1">
                {activity.title}
              </p>
            </div>

            {/* Assignment rows — vertical, no grid */}
            <div className="divide-y divide-[--border]">
              {rows.map((row) => (
                <div key={`${row.carerId}-${row.childId}`} className="px-4 py-3">
                  {/* Carer → Child horizontal line */}
                  <div className="flex items-center gap-2 min-w-0">
                    <UserRound
                      className="w-3.5 h-3.5 text-[--text-muted] shrink-0"
                      aria-hidden
                    />
                    <span className="text-sm text-[--text-primary] truncate">
                      {row.carerFullName}
                    </span>
                    <span className="text-[--text-muted] shrink-0 text-xs mx-1">→</span>
                    <Baby className="w-3.5 h-3.5 text-green-600 shrink-0" aria-hidden />
                    <span className="text-sm text-[--text-primary] truncate">
                      {row.childFullName}
                    </span>
                  </div>
                  {/* Badge below */}
                  <div className="mt-1.5 pl-5">
                    <span
                      className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full"
                      style={
                        row.isNew
                          ? { background: '#ede9fe', color: '#7c3aed' }
                          : { background: '#fef9c3', color: '#a16207' }
                      }
                    >
                      {row.isNew ? 'Nueva asignación' : 'Actualiza'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
        {footer}
      </div>
    )
  }

  // ── DESKTOP layout (unchanged) ──
  return (
    <div className="space-y-5">
      {activityRows.map(({ activity, rows }) => (
        <div
          key={activity.activityId}
          className="rounded-xl border border-[--border] overflow-hidden"
        >
          <div className="flex items-center gap-3 px-4 py-3 bg-slate-50 border-b border-[--border]">
            <ActivityCategoryIcon categoryName={activity.categoryName} size="sm" />
            <p className="text-sm font-semibold text-[--text-primary] truncate">
              {activity.title}
            </p>
          </div>
          <div
            className="grid px-4 py-2 bg-slate-50 border-b border-[--border] text-[10px] font-semibold uppercase tracking-wide text-[--text-muted]"
            style={{ gridTemplateColumns: '1fr 1px 1fr' }}
          >
            <div className="flex items-center gap-1.5">
              <UserRound className="w-3 h-3 text-blue-700" aria-hidden />
              <span className="text-blue-700">Cuidador</span>
            </div>
            <div />
            <div className="flex items-center gap-1.5 pl-3">
              <Baby className="w-3 h-3 text-green-700" aria-hidden />
              <span className="text-green-700">Niño/a asignado</span>
            </div>
          </div>
          <div className="divide-y divide-[--border]">
            {rows.map((row) => (
              <div
                key={`${row.carerId}-${row.childId}`}
                className="grid items-center px-4 py-2.5"
                style={{ gridTemplateColumns: '1fr 1px 1fr' }}
              >
                <div className="flex items-center gap-2 pr-3">
                  <UserRound
                    className="w-3.5 h-3.5 text-[--text-muted] shrink-0"
                    aria-hidden
                  />
                  <span className="text-sm text-[--text-primary] truncate">
                    {row.carerFullName}
                  </span>
                  <span
                    className="shrink-0 text-[10px] font-semibold px-1.5 py-0.5 rounded-full"
                    style={
                      row.isNew
                        ? { background: '#ede9fe', color: '#7c3aed' }
                        : { background: '#fef9c3', color: '#a16207' }
                    }
                  >
                    {row.isNew ? 'Nueva asignación' : 'Actualiza asignación'}
                  </span>
                </div>
                <div className="self-stretch bg-[--border]" />
                <div className="flex items-center gap-2 pl-3">
                  <Baby className="w-3.5 h-3.5 text-green-600 shrink-0" aria-hidden />
                  <span className="text-sm text-[--text-primary] truncate">
                    {row.childFullName}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
      {footer}
    </div>
  )
})
