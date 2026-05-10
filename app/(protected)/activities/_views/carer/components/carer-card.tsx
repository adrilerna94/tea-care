'use client'

import { memo, useState } from 'react'
import { Clock, Eye, Star, User } from 'lucide-react'
import { cn } from '@/components/ui/button'
import type { GroupedCarerActivity } from '../../../_shared/types'
import { ActivityCategoryIcon } from '../../../_shared/components/activity-category-icon'
import { ActivityProgressBar } from '../../../_shared/components/activity-progress-bar'
import { ActivityStatusBadge } from '../../../_shared/components/activity-status-badge'
import { AssignedByBadge } from '../../../_shared/components/assigned-by-badge'
import { ChildrenAvatarStack } from '../../../_shared/components/children-avatar-stack'
import { ChildrenListModal } from '../../../_shared/components/children-list-modal'
import { formatShortDate } from '../../../_shared/utils'

export interface CarerCardProps {
  activity: GroupedCarerActivity
  onSelect: (a: GroupedCarerActivity) => void
  onRegister: (a: GroupedCarerActivity) => void
  onToggleFav: (id: string, current: boolean) => void
}

function CarerCardBase({ activity, onSelect, onRegister, onToggleFav }: CarerCardProps) {
  const [childrenModalOpen, setChildrenModalOpen] = useState(false)

  return (
    <article
      className="relative flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
      onClick={() => onSelect(activity)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onSelect(activity)
        }
      }}
    >
      <button
        type="button"
        aria-label={activity.isFavorite ? 'Quitar de favoritos' : 'Marcar como favorito'}
        aria-pressed={activity.isFavorite}
        onClick={(e) => {
          e.stopPropagation()
          onToggleFav(activity.representativeRow.userActivityId, activity.isFavorite)
        }}
        className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full text-amber-500 transition hover:bg-amber-50"
      >
        <Star
          className={cn('h-4 w-4', activity.isFavorite && 'fill-amber-400')}
          strokeWidth={2}
        />
      </button>

      <div className="flex items-start gap-3">
        <ActivityCategoryIcon categoryName={activity.categoryName} size="md" />
        <div className="min-w-0 flex-1 pr-8">
          <h3 className="text-base font-semibold leading-tight text-slate-900">
            {activity.title}
          </h3>
          <div className="mt-1.5">
            <ActivityStatusBadge status={activity.currentStatus} />
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <ActivityProgressBar
          percentage={activity.progressPercentage}
          status={activity.currentStatus}
        />
        <span className="text-xs text-slate-500">
          {activity.progressPercentage}% completado
        </span>
      </div>

      <div className="flex flex-col gap-1 text-xs text-slate-600">
        <div className="flex items-center gap-1.5">
          <User className="h-3.5 w-3.5 text-slate-400" strokeWidth={2} aria-hidden />
          <span className="truncate">
            {activity.therapistFullName}
            {activity.specialtyName ? ` · ${activity.specialtyName}` : ''}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5 text-slate-400" strokeWidth={2} aria-hidden />
          <span>
            {activity.lastLogDate
              ? `Último: ${formatShortDate(activity.lastLogDate)} · ${activity.totalLogs} registros`
              : 'Sin registros aún'}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <ChildrenAvatarStack
            children={activity.children}
            max={2}
            size="sm"
            onViewAll={() => setChildrenModalOpen(true)}
          />
        </div>
        {activity.representativeRow.createdByRole && (
          <div className="flex items-center gap-1.5 text-slate-500">
            <AssignedByBadge
              role={activity.representativeRow.createdByRole}
              name={activity.representativeRow.createdByFullName}
            />
          </div>
        )}
      </div>

      <ChildrenListModal
        isOpen={childrenModalOpen}
        onClose={() => setChildrenModalOpen(false)}
        activityTitle={activity.title}
        children={activity.children}
      />

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          onRegister(activity)
        }}
        className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
      >
        <Eye className="h-4 w-4" strokeWidth={2} aria-hidden />
        Ver / Registrar
      </button>
    </article>
  )
}

export const CarerCard = memo(CarerCardBase)
