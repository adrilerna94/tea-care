'use client'

import {
  CalendarClock,
  Clock,
  Pencil,
  Trash2,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { AdherenceBadge, CategoryIcon, FavoriteStar, ProgressBar } from '../../../_shared'
import { DIFFICULTY_BG } from '../constants'
import type { Activity } from '../types'

type ActivityDetailProps = {
  activity: Activity
  onEdit: (activity: Activity) => void
  onDelete: (activity: Activity) => void
  onToggleFavorite: (id: string) => void
  pending?: boolean
}

export function ActivityDetail({
  activity,
  onEdit,
  onDelete,
  onToggleFavorite,
  pending,
}: ActivityDetailProps) {
  const completionRate = activity.assignedCount
    ? Math.round((activity.completedCount / activity.assignedCount) * 100)
    : 0

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 space-y-3">
          <CategoryIcon category={activity.category} showLabel />
          <h3 className="text-xl font-extrabold tracking-tight text-slate-950">
            {activity.title}
          </h3>
          <p className="text-sm leading-6 text-slate-600">{activity.objective}</p>
        </div>
        <FavoriteStar
          active={activity.isFavorite}
          onClick={() => onToggleFavorite(activity.id)}
          disabled={pending}
        />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <DetailMetric
          icon={Clock}
          label="Duración"
          value={`${activity.estimatedMinutes} min`}
        />
        <DetailMetric icon={Users} label="Asignaciones" value={activity.assignedCount} />
        <DetailMetric icon={CalendarClock} label="Edad" value={activity.ageRange} />
        <div className="rounded-lg border border-slate-200 p-3">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">
            Dificultad
          </p>
          <span
            className={`mt-2 inline-flex rounded-md px-2 py-1 text-xs font-bold ${DIFFICULTY_BG[activity.difficulty]}`}
          >
            {activity.difficulty}
          </span>
        </div>
      </div>

      <ProgressBar value={completionRate} label="Completadas" />
      <div className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2">
        <span className="text-sm font-medium text-slate-600">Adherencia media</span>
        <AdherenceBadge value={activity.averageAdherence} />
      </div>

      <Separator />

      <DetailSection title="Descripción">{activity.fullDescription}</DetailSection>
      <DetailSection title="Pasos">
        <ol className="list-decimal space-y-2 pl-5">
          {activity.steps
            .split('\n')
            .filter(Boolean)
            .map((step) => (
              <li key={step}>{step}</li>
            ))}
        </ol>
      </DetailSection>
      <DetailSection title="Materiales">{activity.materials}</DetailSection>

      <div className="flex flex-col gap-2 sm:flex-row sm:justify-end">
        <Button variant="ghost" onClick={() => onEdit(activity)} disabled={pending}>
          <Pencil className="mr-2 h-4 w-4" aria-hidden />
          Editar
        </Button>
        <Button
          variant="ghost"
          className="border-red-200 text-red-700 hover:bg-red-50"
          onClick={() => onDelete(activity)}
          disabled={pending}
        >
          <Trash2 className="mr-2 h-4 w-4" aria-hidden />
          Borrar
        </Button>
      </div>
    </div>
  )
}

function DetailMetric({
  icon: Icon,
  label,
  value,
}: {
  icon: LucideIcon
  label: string
  value: string | number
}) {
  return (
    <div className="rounded-lg border border-slate-200 p-3">
      <Icon className="h-4 w-4 text-slate-400" aria-hidden />
      <p className="mt-2 text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">
        {label}
      </p>
      <p className="mt-1 text-sm font-bold text-slate-900">{value}</p>
    </div>
  )
}

function DetailSection({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <section>
      <h4 className="text-sm font-bold text-slate-950">{title}</h4>
      <div className="mt-2 text-sm leading-6 text-slate-600">{children}</div>
    </section>
  )
}
