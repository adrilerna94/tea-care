import { cn } from '@/components/ui/button'

export function AdherenceBadge({ value }: { value: number }) {
  const style =
    value >= 80
      ? 'bg-emerald-50 text-emerald-700 ring-emerald-200'
      : value >= 60
        ? 'bg-amber-50 text-amber-700 ring-amber-200'
        : 'bg-red-50 text-red-700 ring-red-200'

  return (
    <span
      className={cn('inline-flex rounded-md px-2 py-1 text-xs font-bold ring-1', style)}
    >
      {value}%
    </span>
  )
}
