import { PROGRESS_BAR_COLORS } from '../helpers'
import { getStatusKey } from '../utils'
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
    <div
      className={`bg-slate-100 rounded-full h-2 overflow-hidden ${className ?? ''}`}
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={`h-full ${PROGRESS_BAR_COLORS[key]} rounded-full transition-all`}
        style={{ width: `${value}%` }}
      />
    </div>
  )
}
