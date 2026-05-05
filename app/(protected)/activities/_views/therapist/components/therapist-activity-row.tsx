'use client'

import React, { memo, useCallback } from 'react'
import { Eye } from 'lucide-react'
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

export const TherapistActivityRow = memo(function TherapistActivityRow({
  activity,
  onSelect,
}: {
  activity: TherapistActivityView
  onSelect: (a: TherapistActivityView) => void
}) {
  const handleRowClick = useCallback(() => {
    onSelect(activity)
  }, [activity, onSelect])

  const handleEyeClick = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation()
      onSelect(activity)
    },
    [activity, onSelect],
  )

  const status = derivedStatus(activity)

  return (
    <tr
      onClick={handleRowClick}
      className="hover:bg-slate-50 cursor-pointer transition-colors"
    >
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
        <Button
          variant="ghost"
          className="h-8 w-8 p-0 rounded-lg border-0"
          onClick={handleEyeClick}
          aria-label={`Ver ${activity.title}`}
        >
          <Eye className="w-4 h-4 text-[--text-muted]" aria-hidden />
        </Button>
      </td>
    </tr>
  )
})
