'use client'

import { cn } from '@/components/ui/button'
import type { GroupedCarerActivity } from '../../../_shared/types'
import { CarerCard } from './carer-card'

export interface CarerGridProps {
  activities: GroupedCarerActivity[]
  onSelect: (a: GroupedCarerActivity) => void
  onRegister: (a: GroupedCarerActivity) => void
  onToggleFav: (id: string, current: boolean) => void
  className?: string
}

export function CarerGrid({
  activities,
  onSelect,
  onRegister,
  onToggleFav,
  className,
}: CarerGridProps) {
  if (activities.length === 0) {
    return (
      <div
        className={cn(
          'rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-400 shadow-sm',
          className,
        )}
      >
        No hay actividades que coincidan con los filtros
      </div>
    )
  }

  return (
    <div className={cn('grid grid-cols-1 gap-3 sm:grid-cols-2', className)}>
      {activities.map((activity) => (
        <CarerCard
          key={activity.activityId}
          activity={activity}
          onSelect={onSelect}
          onRegister={onRegister}
          onToggleFav={onToggleFav}
        />
      ))}
    </div>
  )
}
