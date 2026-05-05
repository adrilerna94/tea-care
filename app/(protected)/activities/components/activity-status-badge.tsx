import { Badge } from '@/components/ui/badge'
import { cn } from '@/components/ui/button'
import { STATUS_COLORS, STATUS_LABELS, getStatusKey } from '../types'
import type { ActivityStatus } from '../types'

interface ActivityStatusBadgeProps {
  status: ActivityStatus
  className?: string
}

export function ActivityStatusBadge({ status, className }: ActivityStatusBadgeProps) {
  const key = getStatusKey(status)
  return (
    <Badge className={cn(STATUS_COLORS[key], 'border-0', className)}>
      {STATUS_LABELS[key]}
    </Badge>
  )
}
