'use client'

import { useState } from 'react'
import type { CarerActivity } from '../../../../_shared/types'
import type { AssignedChild } from './types'
import {
  FormSelect,
  FormSelectContent,
  FormSelectItem,
  FormSelectTrigger,
  FormSelectValue,
} from '@/components/ui/select'

interface BulkAssignStepActivitiesProps {
  allChildren: AssignedChild[]
  activities: CarerActivity[]
  assignmentMap: Record<string, string[]>
  onAddActivity: (childId: string, activityId: string) => void
  onRemoveActivity: (childId: string, activityId: string) => void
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

function ChildActivityCard({
  child,
  activities,
  assigned,
  onAdd,
  onRemove,
}: {
  child: AssignedChild
  activities: CarerActivity[]
  assigned: string[]
  onAdd: (activityId: string) => void
  onRemove: (activityId: string) => void
}) {
  const [selectKey, setSelectKey] = useState(0)

  const available = activities.filter((a) => !assigned.includes(a.activityId))

  // NOTA: quitar un tag aquí solo elimina la actividad del dto de esta sesión.
  // Las asignaciones existentes en base de datos se eliminan desde el detail panel.
  // Si el carer desmarca una actividad pre-existente y confirma, no se re-asignará
  // pero tampoco se eliminará — comportamiento intencionado.
  function handleAdd(activityId: string) {
    onAdd(activityId)
    setSelectKey((k) => k + 1)
  }

  return (
    <div className="rounded-xl border border-slate-100 bg-white p-4 flex flex-col gap-3 shadow-sm">
      <div className="flex items-center gap-3">
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shrink-0"
          style={{ background: '#e0e7ff', color: '#3730a3' }}
        >
          {getInitials(child.displayName)}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-slate-800 truncate">
            {child.displayName}
          </p>
          <p className="text-xs text-slate-400">
            {assigned.length} actividad{assigned.length !== 1 ? 'es' : ''} asignada
            {assigned.length !== 1 ? 's' : ''}
          </p>
        </div>
      </div>

      <FormSelect key={selectKey} onValueChange={handleAdd}>
        <FormSelectTrigger className="w-full text-sm">
          <FormSelectValue placeholder="+ Añadir actividad..." />
        </FormSelectTrigger>
        <FormSelectContent>
          {available.length === 0 ? (
            <div className="px-3 py-2 text-xs text-slate-400">
              Todas las actividades asignadas
            </div>
          ) : (
            available.map((act) => (
              <FormSelectItem key={act.activityId} value={act.activityId}>
                {act.title}
              </FormSelectItem>
            ))
          )}
        </FormSelectContent>
      </FormSelect>

      {assigned.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {assigned.map((actId) => {
            const act = activities.find((a) => a.activityId === actId)
            if (!act) return null
            const colors = CATEGORY_COLORS[act.categoryName] ?? DEFAULT_COLOR
            return (
              <span
                key={actId}
                className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium"
                style={{ background: colors.bg, color: colors.color }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ background: colors.color }}
                  aria-hidden
                />
                {act.title}
                <button
                  type="button"
                  onClick={() => onRemove(actId)}
                  className="ml-0.5 hover:opacity-70 transition-opacity"
                  aria-label={`Eliminar ${act.title}`}
                >
                  ×
                </button>
              </span>
            )
          })}
        </div>
      )}
    </div>
  )
}

export function BulkAssignStepActivities({
  allChildren,
  activities,
  assignmentMap,
  onAddActivity,
  onRemoveActivity,
}: BulkAssignStepActivitiesProps) {
  return (
    <div className="flex flex-col gap-4">
      <div
        className="rounded-xl border px-4 py-3 text-sm text-slate-600"
        style={{ background: '#F8FAFC', borderColor: '#E2E8F0' }}
      >
        Paso opcional. Puedes continuar sin asignar actividades.
      </div>

      {allChildren.map((child) => (
        <ChildActivityCard
          key={child.id}
          child={child}
          activities={activities}
          assigned={assignmentMap[child.id] ?? []}
          onAdd={(actId) => onAddActivity(child.id, actId)}
          onRemove={(actId) => onRemoveActivity(child.id, actId)}
        />
      ))}
    </div>
  )
}
