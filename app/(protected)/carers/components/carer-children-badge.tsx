import { Baby } from 'lucide-react'
import type { CarerChild } from '../types'

interface CarerChildrenBadgeProps {
  children: CarerChild[]
  compact?: boolean
}

export function CarerChildrenBadge({
  children,
  compact = false,
}: CarerChildrenBadgeProps) {
  if (!compact) {
    return (
      <span className="text-sm text-[--text-secondary]">
        {children.length === 0
          ? 'Sin niños'
          : children.map((c) => c.firstName).join(', ')}
      </span>
    )
  }

  const label = (() => {
    if (children.length === 0) return 'Sin niños'
    if (children.length === 1) return children[0].firstName
    if (children.length === 2) return `${children[0].firstName}, ${children[1].firstName}`
    return `${children[0].firstName}, ${children[1].firstName} +${children.length - 2}`
  })()

  return (
    <span className="flex items-center gap-1 text-sm text-[--text-secondary]">
      <Baby className="h-4 w-4 text-blue-400 shrink-0" aria-hidden />
      <span className={children.length === 0 ? 'text-[--text-muted]' : ''}>{label}</span>
    </span>
  )
}
