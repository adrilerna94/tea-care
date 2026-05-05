'use client'

import { memo, useCallback } from 'react'
import { Users, CheckCircle2, HandHelping, Clock } from 'lucide-react'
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
}: {
  activity: TherapistActivityView
  onSelect: (a: TherapistActivityView) => void
}) {
  const handleSelect = useCallback(() => onSelect(activity), [activity, onSelect])
  const status = derivedStatus(activity)

  return (
    <div className="rounded-xl border bg-[--bg-white] shadow-[--shadow-sm] p-4 space-y-3">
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
          <ActivityProgressBar value={activity.avgProgress} status={status} className="flex-1" />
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

      <Button
        variant="ghost"
        className="w-full rounded-xl text-sm"
        onClick={handleSelect}
      >
        Ver detalle
      </Button>
    </div>
  )
})
