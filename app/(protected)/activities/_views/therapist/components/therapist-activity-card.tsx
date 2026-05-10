'use client'

import { memo, useCallback, useTransition } from 'react'
import {
  Users,
  CheckCircle2,
  HandHelping,
  Clock,
  UserPlus,
  UserCog,
  Trash2,
  Pencil,
  Eye,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ActivityCategoryIcon } from '../../../components/activity-category-icon'
import { ActivityProgressBar } from '../../../components/activity-progress-bar'
import { ActivityStatusBadge } from '../../../components/activity-status-badge'
import { formatShortDate } from '../../../types'
import type { TherapistActivityView } from '../../../types'
import { derivedStatus } from './therapist-activity-row'

export const TherapistActivityCard = memo(function TherapistActivityCard({
  activity,
  onSelect,
  onAssign,
  onEditAssign,
  onRemoveAssign,
  isSelected = false,
  onToggleSelect,
}: {
  activity: TherapistActivityView
  onSelect: (a: TherapistActivityView) => void
  onAssign: (a: TherapistActivityView) => void
  onEditAssign: (a: TherapistActivityView) => void
  onRemoveAssign: (a: TherapistActivityView) => void
  isSelected?: boolean
  onToggleSelect?: () => void
}) {
  const [, startTransition] = useTransition()
  const handleSelect = useCallback(() => onSelect(activity), [activity, onSelect])

  const handleCardClick = useCallback(() => {
    onToggleSelect?.()
  }, [onToggleSelect])

  const handleAssign = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation()
      startTransition(() => onAssign(activity))
    },
    [activity, onAssign],
  )

  const handleEdit = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation()
      startTransition(() => onEditAssign(activity))
    },
    [activity, onEditAssign],
  )

  const handleRemove = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation()
      startTransition(() => onRemoveAssign(activity))
    },
    [activity, onRemoveAssign],
  )

  const handleSelectClick = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation()
      handleSelect()
    },
    [handleSelect],
  )

  const status = derivedStatus(activity)
  const count = activity.carerAssignments.length

  return (
    <div
      className="rounded-xl border bg-[--bg-white] shadow-[--shadow-sm] p-4 space-y-3 relative cursor-pointer"
      style={isSelected ? { borderColor: '#7c3aed', background: '#faf8ff' } : undefined}
      onClick={handleCardClick}
    >
      {/* Selection checkbox */}
      <div
        className="absolute top-2.5 right-2.5 w-4 h-4 rounded-[5px] border-2 flex items-center justify-center transition-colors z-10"
        style={
          isSelected
            ? { borderColor: '#7c3aed', background: '#7c3aed' }
            : { borderColor: '#cbd5e1', background: '#fff' }
        }
        aria-hidden
      >
        {isSelected && (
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

      <div className="flex items-start gap-3">
        <ActivityCategoryIcon categoryName={activity.categoryName} size="md" />
        <div className="min-w-0 flex-1">
          <p className="font-medium text-sm text-[--text-primary] leading-snug">
            {activity.title}
          </p>
          <Badge variant="outline" className="mt-1">
            {activity.categoryName}
          </Badge>
        </div>
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center gap-2">
          <ActivityProgressBar
            value={activity.avgProgress}
            status={status}
            className="flex-1"
          />
          <span className="text-xs text-[--text-muted] whitespace-nowrap">
            {activity.avgProgress}%
          </span>
        </div>
        <ActivityStatusBadge status={status} />
      </div>

      <div className="space-y-1 text-xs text-[--text-secondary]">
        <div className="flex items-center gap-1.5">
          <Users className="w-3.5 h-3.5 text-[--text-muted]" aria-hidden />
          <span>{activity.totalAssigned} cuidadores asignados</span>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-green-600" aria-hidden />
            {activity.completedCount}
          </span>
          <span className="flex items-center gap-1">
            <HandHelping className="w-3.5 h-3.5 text-amber-600" aria-hidden />
            {activity.withHelpCount}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-slate-400" aria-hidden />
            {activity.notStartedCount} sin iniciar
          </span>
        </div>
        <div className="text-[--text-muted]">
          Creada: {formatShortDate(activity.activityCreatedAt)}
        </div>
      </div>

      <div className="flex items-center gap-1.5 pt-1">
        {count === 0 && (
          <button
            type="button"
            title="Crear asignación"
            onClick={handleAssign}
            style={{
              color: '#7c3aed',
              backgroundColor: '#f5f3ff',
              borderColor: '#ddd6fe',
            }}
            className="h-8 w-8 p-0 rounded-lg border flex items-center justify-center transition-opacity hover:opacity-80"
            aria-label="Crear asignación"
          >
            <UserPlus className="w-4 h-4" aria-hidden />
          </button>
        )}
        {count >= 1 && (
          <button
            type="button"
            title="Editar asignación"
            onClick={handleEdit}
            style={{
              color: '#2563eb',
              backgroundColor: '#eff6ff',
              borderColor: '#bfdbfe',
            }}
            className="h-8 w-8 p-0 rounded-lg border flex items-center justify-center transition-opacity hover:opacity-80"
            aria-label="Editar asignación"
          >
            <UserCog className="w-4 h-4" aria-hidden />
          </button>
        )}
        {count === 1 && (
          <button
            type="button"
            title="Eliminar asignación"
            onClick={handleRemove}
            style={{
              color: '#dc2626',
              backgroundColor: '#fef2f2',
              borderColor: '#fecaca',
            }}
            className="h-8 w-8 p-0 rounded-lg border flex items-center justify-center transition-opacity hover:opacity-80"
            aria-label="Eliminar asignación"
          >
            <Trash2 className="w-4 h-4" aria-hidden />
          </button>
        )}
        <Button
          variant="ghost"
          className="h-8 w-8 p-0 rounded-lg border-0"
          onClick={handleSelectClick}
          aria-label="Editar actividad"
          title="Editar actividad"
        >
          <Pencil className="w-4 h-4 text-[--text-muted]" aria-hidden />
        </Button>
        <Button
          variant="ghost"
          className="flex-1 rounded-xl text-sm"
          onClick={handleSelectClick}
        >
          <Eye className="w-4 h-4 mr-1.5 text-[--text-muted]" aria-hidden />
          Ver detalle
        </Button>
      </div>
    </div>
  )
})
