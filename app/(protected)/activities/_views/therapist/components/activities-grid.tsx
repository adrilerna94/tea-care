'use client'

import { Clock, Eye, Pencil, Trash2, Users, type LucideIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { AdherenceBadge, CategoryIcon, FavoriteStar, ProgressBar } from '../../../_shared'
import type { Activity } from '../types'

type ActivitiesGridProps = {
  activities: Activity[]
  onSelect: (activity: Activity) => void
  onEdit: (activity: Activity) => void
  onDelete: (activity: Activity) => void
  onToggleFavorite: (id: string) => void
  pending?: boolean
}

export function ActivitiesGrid({
  activities,
  onSelect,
  onEdit,
  onDelete,
  onToggleFavorite,
  pending,
}: ActivitiesGridProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {activities.map((activity) => {
        const completionRate = activity.assignedCount
          ? Math.round((activity.completedCount / activity.assignedCount) * 100)
          : 0

        return (
          <article
            key={activity.id}
            className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm"
          >
            <div className="flex items-start justify-between gap-3">
              <CategoryIcon category={activity.category} showLabel />
              <FavoriteStar
                active={activity.isFavorite}
                onClick={() => onToggleFavorite(activity.id)}
                disabled={pending}
              />
            </div>
            <button
              type="button"
              onClick={() => onSelect(activity)}
              className="mt-3 block text-left text-lg font-extrabold tracking-tight text-slate-950"
            >
              {activity.title}
            </button>
            <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">
              {activity.objective}
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2 text-sm text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-slate-400" aria-hidden />
                {activity.estimatedMinutes} min
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users className="h-4 w-4 text-slate-400" aria-hidden />
                {activity.assignedCount} asign.
              </span>
            </div>
            <div className="mt-4 space-y-3">
              <ProgressBar value={completionRate} label="Completadas" />
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-500">Adherencia</span>
                <AdherenceBadge value={activity.averageAdherence} />
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2">
              <CardButton label="Ver" icon={Eye} onClick={() => onSelect(activity)} />
              <CardButton label="Editar" icon={Pencil} onClick={() => onEdit(activity)} />
              <CardButton
                label="Borrar"
                icon={Trash2}
                onClick={() => onDelete(activity)}
                danger
              />
            </div>
          </article>
        )
      })}
    </div>
  )
}

function CardButton({
  label,
  icon: Icon,
  onClick,
  danger,
}: {
  label: string
  icon: LucideIcon
  onClick: () => void
  danger?: boolean
}) {
  return (
    <Button
      type="button"
      variant="ghost"
      onClick={onClick}
      className={`h-10 px-2 text-xs ${danger ? 'border-red-200 text-red-700 hover:bg-red-50' : ''}`}
    >
      <Icon className="mr-1.5 h-4 w-4" aria-hidden />
      {label}
    </Button>
  )
}
