import { cn } from '@/components/ui/button'
import { PROGRESS_BAR_COLORS, getStatusKey } from '../types'
import type { ActivityStatus } from '../types'

interface ActivityProgressBarProps {
  value: number
  status: ActivityStatus
  className?: string
}

export function ActivityProgressBar({
  value,
  status,
  className,
}: ActivityProgressBarProps) {
  const key = getStatusKey(status)
  return (
    <div className={cn('bg-slate-100 rounded-full h-2', className)}>
      <div
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={100}
        className={cn('h-2 rounded-full transition-all', PROGRESS_BAR_COLORS[key])}
        style={{ width: `${value}%` }}
      />
    </div>
  )
}
