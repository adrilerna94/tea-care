'use client'

import { memo, useState } from 'react'
import { Eye, Star } from 'lucide-react'
import { cn } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import type { GroupedCarerActivity } from '../../../_shared/types'
import { ActivityAvatar } from '../../../_shared/components/activity-avatar'
import { ActivityCategoryIcon } from '../../../_shared/components/activity-category-icon'
import { ActivityProgressBar } from '../../../_shared/components/activity-progress-bar'
import { ActivityStatusBadge } from '../../../_shared/components/activity-status-badge'
import { ChildrenAvatarStack } from '../../../_shared/components/children-avatar-stack'
import { ChildrenListModal } from '../../../_shared/components/children-list-modal'
import { formatDate } from '../../../_shared/utils'

export interface CarerRowProps {
  activity: GroupedCarerActivity
  onSelect: (a: GroupedCarerActivity) => void
  onRegister: (a: GroupedCarerActivity) => void
  onToggleFav: (id: string, current: boolean) => void
}

function CarerRowBase({ activity, onSelect, onRegister, onToggleFav }: CarerRowProps) {
  const [childrenModalOpen, setChildrenModalOpen] = useState(false)

  return (
    <tr
      className="cursor-pointer border-t border-slate-100 text-sm text-slate-700 transition hover:bg-slate-50"
      onClick={() => onSelect(activity)}
    >
      <td className="px-3 py-3.5 md:px-4 md:py-4 lg:px-6">
        <div className="flex items-center gap-3">
          <ActivityCategoryIcon categoryName={activity.categoryName} size="sm" />
          <span className="font-medium text-slate-900">{activity.title}</span>
        </div>
      </td>
      <td className="px-3 py-3.5 md:px-4 md:py-4 lg:px-6">
        <Badge variant="secondary" className="bg-teal-50 text-teal-700">
          {activity.categoryName}
        </Badge>
      </td>
      <td className="px-3 py-3.5 md:px-4 md:py-4 lg:px-6">
        <div className="flex items-center gap-2">
          <ActivityAvatar fullName={activity.therapistFullName} size="xs" />
          <span className="truncate">{activity.therapistFullName}</span>
        </div>
      </td>
      <td className="px-3 py-3.5 text-slate-500 md:px-4 md:py-4 lg:px-6">
        {activity.specialtyName ?? '—'}
      </td>
      <td className="px-3 py-3.5 md:px-4 md:py-4 lg:px-6">
        <ActivityStatusBadge status={activity.currentStatus} />
      </td>
      <td className="px-3 py-3.5 md:px-4 md:py-4 lg:px-6">
        <ChildrenAvatarStack
          children={activity.children}
          max={2}
          size="sm"
          onViewAll={() => setChildrenModalOpen(true)}
        />
        <ChildrenListModal
          isOpen={childrenModalOpen}
          onClose={() => setChildrenModalOpen(false)}
          activityTitle={activity.title}
          children={activity.children}
        />
      </td>
      <td className="px-3 py-3.5 md:px-4 md:py-4 lg:px-6">
        <div className="flex flex-col gap-1">
          <ActivityProgressBar
            percentage={activity.progressPercentage}
            status={activity.currentStatus}
          />
          <span className="text-xs text-slate-500">{activity.progressPercentage}%</span>
        </div>
      </td>
      <td className="px-3 py-3.5 text-slate-500 md:px-4 md:py-4 lg:px-6">
        {formatDate(activity.lastLogDate)}
      </td>
      <td className="px-2 py-3.5 text-center md:py-4 lg:px-3">
        <button
          type="button"
          aria-label={
            activity.isFavorite ? 'Quitar de favoritos' : 'Marcar como favorito'
          }
          aria-pressed={activity.isFavorite}
          onClick={(e) => {
            e.stopPropagation()
            onToggleFav(activity.representativeRow.userActivityId, activity.isFavorite)
          }}
          className="grid h-9 w-9 place-items-center rounded-full text-amber-500 transition hover:bg-amber-50"
        >
          <Star
            className={cn('h-4 w-4', activity.isFavorite && 'fill-amber-400')}
            strokeWidth={2}
          />
        </button>
      </td>
      <td className="px-2 py-3.5 text-center md:py-4 lg:px-3">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            onRegister(activity)
          }}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-100"
        >
          <Eye className="h-3.5 w-3.5" strokeWidth={2} aria-hidden />
          Registrar
        </button>
      </td>
    </tr>
  )
}

export const CarerRow = memo(CarerRowBase)
