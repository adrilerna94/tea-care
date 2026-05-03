import { cn } from '@/components/ui/button'
import type { ActivityStatus } from '../types'
import { STATUS_COLORS, STATUS_LABELS, getStatusKey } from '../utils'

export interface ActivityStatusBadgeProps {
  status: ActivityStatus
  className?: string
}

export function ActivityStatusBadge({ status, className }: ActivityStatusBadgeProps) {
  const key = getStatusKey(status)
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium leading-none',
        STATUS_COLORS[key],
        className,
      )}
    >
      {STATUS_LABELS[key]}
    </span>
  )
}
