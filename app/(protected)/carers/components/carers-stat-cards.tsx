import { Users, UserCheck, ClipboardList, TrendingUp } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { TherapistCarerStats } from '../types'

interface StatCardData {
  id: string
  iconBg: string
  iconColor: string
  Icon: LucideIcon
  value: string | number
  label: string
}

function StatCard({ iconBg, iconColor, Icon, value, label }: Omit<StatCardData, 'id'>) {
  return (
    <div className="rounded-xl border bg-[--bg-white] p-4 shadow-[--shadow-sm] flex items-center gap-3">
      <div className={`rounded-lg ${iconBg} p-2`}>
        <Icon className={`h-5 w-5 ${iconColor}`} aria-hidden />
      </div>
      <div>
        <p className="text-2xl font-bold text-[--text-primary]">{value}</p>
        <p className="text-xs text-[--text-muted]">{label}</p>
      </div>
    </div>
  )
}

interface CarersStatCardsProps {
  stats: TherapistCarerStats
}

export function CarersStatCards({ stats }: CarersStatCardsProps) {
  const cards: StatCardData[] = [
    {
      id: 'total',
      iconBg: 'bg-slate-100',
      iconColor: 'text-slate-600',
      Icon: Users,
      value: stats.totalCarers,
      label: 'Total cuidadores',
    },
    {
      id: 'active',
      iconBg: 'bg-green-100',
      iconColor: 'text-green-600',
      Icon: UserCheck,
      value: stats.activeCarers,
      label: 'Cuidadores activos',
    },
    {
      id: 'activities',
      iconBg: 'bg-indigo-100',
      iconColor: 'text-indigo-600',
      Icon: ClipboardList,
      value: stats.totalAssignedActivities,
      label: 'Actividades asign.',
    },
    {
      id: 'progress',
      iconBg: 'bg-amber-100',
      iconColor: 'text-amber-600',
      Icon: TrendingUp,
      value: `${stats.avgProgressPercentage}%`,
      label: 'Progreso medio',
    },
  ]

  return (
    <>
      {/* Mobile: horizontal scroll-snap */}
      <div className="md:hidden overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        <div className="flex gap-3 snap-x snap-mandatory">
          {cards.map((card) => (
            <div key={card.id} className="min-w-[75vw] snap-start flex-shrink-0">
              <StatCard {...card} />
            </div>
          ))}
        </div>
      </div>

      {/* Desktop: 4-column grid */}
      <div className="hidden md:grid grid-cols-4 gap-3">
        {cards.map((card) => (
          <StatCard key={card.id} {...card} />
        ))}
      </div>
    </>
  )
}
