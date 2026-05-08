import type { ElementType } from 'react'
import { BookOpen, Users, TrendingUp, CheckCircle2 } from 'lucide-react'
import type { TherapistActivityStats } from '../../../types'

interface TherapistActivityStatCardsProps {
  stats: TherapistActivityStats
}

interface StatCardConfig {
  label: string
  value: string | number
  icon: ElementType
  iconContainerClass: string
  iconClass: string
}

export function TherapistActivityStatCards({ stats }: TherapistActivityStatCardsProps) {
  const cards: StatCardConfig[] = [
    {
      label: 'Total actividades',
      value: stats.totalActivities,
      icon: BookOpen,
      iconContainerClass: 'bg-slate-100',
      iconClass: 'text-slate-600',
    },
    {
      label: 'Total asignaciones',
      value: stats.totalAssignments,
      icon: Users,
      iconContainerClass: 'bg-indigo-100',
      iconClass: 'text-indigo-600',
    },
    {
      label: 'Progreso medio',
      value: `${stats.avgProgress}%`,
      icon: TrendingUp,
      iconContainerClass: 'bg-amber-100',
      iconClass: 'text-amber-600',
    },
    {
      label: 'Completadas al 100%',
      value: stats.fullyCompleted,
      icon: CheckCircle2,
      iconContainerClass: 'bg-green-100',
      iconClass: 'text-green-600',
    },
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {cards.map((card) => (
        <StatCard key={card.label} {...card} />
      ))}
    </div>
  )
}

function StatCard({
  label,
  value,
  icon: Icon,
  iconContainerClass,
  iconClass,
}: StatCardConfig) {
  return (
    <div className="rounded-xl border bg-[--bg-white] p-4 shadow-[--shadow-sm] flex items-center gap-3">
      <div
        className={`rounded-full w-10 h-10 flex items-center justify-center shrink-0 ${iconContainerClass}`}
      >
        <Icon className={`w-5 h-5 ${iconClass}`} strokeWidth={2} aria-hidden />
      </div>
      <div className="min-w-0">
        <p className="text-2xl font-bold text-[--text-primary] leading-none">{value}</p>
        <p className="text-xs text-[--text-muted] mt-0.5 leading-tight">{label}</p>
      </div>
    </div>
  )
}
