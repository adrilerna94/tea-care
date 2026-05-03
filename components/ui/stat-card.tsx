import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/components/ui/button'

type StatCardProps = {
  label: string
  value: string | number
  hint?: string
  icon?: LucideIcon
  accent?: string
  children?: ReactNode
  className?: string
}

export function StatCard({
  label,
  value,
  hint,
  icon: Icon,
  accent = 'bg-slate-900',
  children,
  className,
}: StatCardProps) {
  return (
    <section
      className={cn(
        'rounded-lg border border-slate-200 bg-white p-4 shadow-sm',
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">
            {label}
          </p>
          <p className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950">
            {value}
          </p>
        </div>
        {Icon && (
          <span
            className={cn(
              'grid h-10 w-10 shrink-0 place-items-center rounded-lg text-white',
              accent,
            )}
          >
            <Icon className="h-5 w-5" aria-hidden />
          </span>
        )}
      </div>
      {hint && <p className="mt-3 text-sm text-slate-500">{hint}</p>}
      {children}
    </section>
  )
}
