import { cn } from '@/components/ui/button'
import type { ActivityStatus } from '../types'
import { PROGRESS_BAR_COLORS, getStatusKey } from '../utils'

export interface ActivityProgressBarProps {
  percentage: number
  status: ActivityStatus
  className?: string
}

export function ActivityProgressBar({
  percentage,
  status,
  className,
}: ActivityProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, percentage))
  const key = getStatusKey(status)

  return (
    <div
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      className={cn('h-1.5 w-full overflow-hidden rounded-full bg-slate-100', className)}
    >
      <div
        className={cn('h-full rounded-full transition-all', PROGRESS_BAR_COLORS[key])}
        style={{ width: `${clamped}%` }}
      />
    </div>
  )
}
