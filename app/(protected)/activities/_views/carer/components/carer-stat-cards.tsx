import {
  CheckCircle2,
  ClipboardList,
  HelpCircle,
  MinusCircle,
  type LucideIcon,
} from 'lucide-react'
import { cn } from '@/components/ui/button'
import type { ActivityStats } from '../../../_shared/types'

export interface CarerStatCardsProps {
  stats: ActivityStats
  className?: string
}

interface StatCardConfig {
  key: keyof ActivityStats
  label: string
  Icon: LucideIcon
  iconColor: string
  iconBg: string
}

const CARDS: StatCardConfig[] = [
  {
    key: 'total',
    label: 'Total',
    Icon: ClipboardList,
    iconColor: 'text-slate-600',
    iconBg: 'bg-slate-100',
  },
  {
    key: 'completed',
    label: 'Completadas',
    Icon: CheckCircle2,
    iconColor: 'text-emerald-600',
    iconBg: 'bg-emerald-100',
  },
  {
    key: 'withHelp',
    label: 'Con ayuda',
    Icon: HelpCircle,
    iconColor: 'text-amber-600',
    iconBg: 'bg-amber-100',
  },
  {
    key: 'notRegistered',
    label: 'Sin registro',
    Icon: MinusCircle,
    iconColor: 'text-slate-500',
    iconBg: 'bg-slate-100',
  },
]

export function CarerStatCards({ stats, className }: CarerStatCardsProps) {
  return (
    <div className={cn('grid grid-cols-2 gap-3 md:grid-cols-4', className)}>
      {CARDS.map(({ key, label, Icon, iconColor, iconBg }) => (
        <article
          key={key}
          className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
        >
          <span
            className={cn(
              'flex h-10 w-10 shrink-0 items-center justify-center rounded-full',
              iconBg,
            )}
            aria-hidden
          >
            <Icon className={cn('h-5 w-5', iconColor)} strokeWidth={2} />
          </span>
          <div className="min-w-0">
            <p className="text-xs font-medium text-slate-500">{label}</p>
            <p className="text-xl font-semibold text-slate-900">{stats[key]}</p>
          </div>
        </article>
      ))}
    </div>
  )
}
