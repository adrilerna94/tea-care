'use client'

import React, { memo, useCallback, useTransition } from 'react'
import { Eye, UserPlus, UserCog, Trash2, Pencil } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ActivityCategoryIcon } from '../../../components/activity-category-icon'
import { ActivityProgressBar } from '../../../components/activity-progress-bar'
import { ActivityStatusBadge } from '../../../components/activity-status-badge'
import { formatShortDate } from '../../../types'
import type { TherapistActivityView, ActivityStatus } from '../../../types'

export function derivedStatus(a: TherapistActivityView): ActivityStatus {
  if (a.totalAssigned === 0) return null
  if (a.avgProgress === 100) return 'completed'
  if (a.avgProgress > 0) return 'with_help'
  return 'not_completed'
}

type ActionButtonDef = {
  icon: React.ElementType
  title: string
  color: string
  bg: string
  border: string
  handler: (e: React.MouseEvent) => void
}

function getActionButtons(
  count: number,
  onAssign: (e: React.MouseEvent) => void,
  onEdit: (e: React.MouseEvent) => void,
  onRemove: (e: React.MouseEvent) => void,
): ActionButtonDef[] {
  if (count === 0) {
    return [
      {
        icon: UserPlus,
        title: 'Crear asignación',
        color: '#7c3aed',
        bg: '#f5f3ff',
        border: '#ddd6fe',
        handler: onAssign,
      },
    ]
  }
  if (count === 1) {
    return [
      {
        icon: UserCog,
        title: 'Editar asignación',
        color: '#2563eb',
        bg: '#eff6ff',
        border: '#bfdbfe',
        handler: onEdit,
      },
      {
        icon: Trash2,
        title: 'Eliminar asignación',
        color: '#dc2626',
        bg: '#fef2f2',
        border: '#fecaca',
        handler: onRemove,
      },
    ]
  }
  return [
    {
      icon: UserCog,
      title: 'Editar asignación',
      color: '#2563eb',
      bg: '#eff6ff',
      border: '#bfdbfe',
      handler: onEdit,
    },
  ]
}

export const TherapistActivityRow = memo(function TherapistActivityRow({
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

  const handleRowClick = useCallback(() => {
    onSelect(activity)
  }, [activity, onSelect])

  const handleCheckboxClick = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation()
      onToggleSelect?.()
    },
    [onToggleSelect],
  )

  const handleEyeClick = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation()
      onSelect(activity)
    },
    [activity, onSelect],
  )

  const handleAssignClick = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation()
      startTransition(() => onAssign(activity))
    },
    [activity, onAssign],
  )

  const handleEditClick = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation()
      startTransition(() => onEditAssign(activity))
    },
    [activity, onEditAssign],
  )

  const handleRemoveClick = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation()
      startTransition(() => onRemoveAssign(activity))
    },
    [activity, onRemoveAssign],
  )

  const status = derivedStatus(activity)
  const actionButtons = getActionButtons(
    activity.carerAssignments.length,
    handleAssignClick,
    handleEditClick,
    handleRemoveClick,
  )

  return (
    <tr
      onClick={handleRowClick}
      className="hover:bg-slate-50 cursor-pointer transition-colors"
      style={isSelected ? { background: '#f5f3ff' } : undefined}
    >
      <td className="px-3 py-3 w-10" onClick={handleCheckboxClick}>
        <div
          className="w-4 h-4 rounded-[5px] border-2 flex items-center justify-center transition-colors"
          style={
            isSelected
              ? { borderColor: '#7c3aed', background: '#7c3aed' }
              : { borderColor: '#cbd5e1', background: '#fff' }
          }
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
      </td>
      <td className="px-4 py-3">
        <div className="flex items-center gap-3">
          <ActivityCategoryIcon categoryName={activity.categoryName} size="sm" />
          <div className="min-w-0">
            <p className="font-medium text-sm text-[--text-primary] truncate">
              {activity.title}
            </p>
            {activity.objective && (
              <p className="text-xs text-[--text-muted] truncate max-w-[200px]">
                {activity.objective}
              </p>
            )}
          </div>
        </div>
      </td>
      <td className="px-4 py-3">
        <Badge variant="outline">{activity.categoryName}</Badge>
      </td>
      <td className="px-4 py-3 text-center">
        <span className="text-sm text-[--text-secondary]">{activity.totalAssigned}</span>
      </td>
      <td className="px-4 py-3">
        <div className="flex items-center gap-2">
          <ActivityProgressBar
            value={activity.avgProgress}
            status={status}
            className="flex-1 min-w-[80px]"
          />
          <span className="text-xs text-[--text-muted] whitespace-nowrap">
            {activity.avgProgress}%
          </span>
        </div>
      </td>
      <td className="px-4 py-3">
        <ActivityStatusBadge status={status} />
      </td>
      <td className="px-4 py-3">
        <span className="text-sm text-[--text-muted]">
          {activity.completedCount} / {activity.totalAssigned}
        </span>
      </td>
      <td className="px-4 py-3">
        <span className="text-sm text-[--text-secondary]">
          {formatShortDate(activity.activityCreatedAt)}
        </span>
      </td>
      <td className="px-4 py-3">
        <div className="flex items-center gap-1">
          {actionButtons.map((btn) => {
            const Icon = btn.icon
            return (
              <button
                key={btn.title}
                type="button"
                title={btn.title}
                onClick={btn.handler}
                style={{
                  color: btn.color,
                  backgroundColor: btn.bg,
                  borderColor: btn.border,
                }}
                className="h-8 w-8 p-0 rounded-lg border flex items-center justify-center transition-opacity hover:opacity-80"
                aria-label={btn.title}
              >
                <Icon className="w-4 h-4" aria-hidden />
              </button>
            )
          })}
          <Button
            variant="ghost"
            className="h-8 w-8 p-0 rounded-lg border-0"
            onClick={handleEyeClick}
            aria-label={`Ver ${activity.title}`}
            title="Editar actividad"
          >
            <Pencil className="w-4 h-4 text-[--text-muted]" aria-hidden />
          </Button>
          <Button
            variant="ghost"
            className="h-8 w-8 p-0 rounded-lg border-0"
            onClick={handleEyeClick}
            aria-label={`Ver ${activity.title}`}
            title="Ver detalle"
          >
            <Eye className="w-4 h-4 text-[--text-muted]" aria-hidden />
          </Button>
        </div>
      </td>
    </tr>
  )
})
