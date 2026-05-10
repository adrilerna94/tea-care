import { Badge } from '@/components/ui/badge'
import { STATUS_COLORS, STATUS_LABELS } from '../helpers'
import { getStatusKey } from '../utils'
import type { ActivityStatus } from '../types'

interface ActivityStatusBadgeProps {
  status: ActivityStatus
  className?: string
}

export function ActivityStatusBadge({ status, className }: ActivityStatusBadgeProps) {
  const key = getStatusKey(status)
  return (
    <Badge className={`${STATUS_COLORS[key]} border-0 ${className ?? ''}`}>
      {STATUS_LABELS[key]}
    </Badge>
  )
}
