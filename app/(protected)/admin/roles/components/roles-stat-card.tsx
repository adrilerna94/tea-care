import type { LucideIcon } from 'lucide-react'

type StatVariant = 'default' | 'green' | 'slate'

type RolesStatCardProps = {
  label: string
  value: string | number
  icon?: LucideIcon
  variant?: StatVariant
}

const variantStyles: Record<StatVariant, { icon: string; value: string }> = {
  default: { icon: 'text-slate-400', value: 'text-slate-900' },
  green: { icon: 'text-green-500', value: 'text-green-700' },
  slate: { icon: 'text-slate-400', value: 'text-slate-500' },
}

export default function RolesStatCard({
  label,
  value,
  icon: Icon,
  variant = 'default',
}: RolesStatCardProps) {
  const styles = variantStyles[variant]

  return (
    <div className="flex min-w-0 flex-col gap-1 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm ring-1 ring-slate-900/[0.03]">
      <div className="flex items-center gap-2">
        {Icon && (
          <Icon
            className={`h-4 w-4 shrink-0 ${styles.icon}`}
            strokeWidth={2}
            aria-hidden
          />
        )}
        <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.06em] text-slate-400">
          {label}
        </span>
      </div>
      <p className={`text-2xl font-extrabold tracking-tight ${styles.value}`}>{value}</p>
    </div>
  )
}
