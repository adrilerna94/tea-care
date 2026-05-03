import {
  CalendarCheck,
  Hand,
  MessageCircle,
  Puzzle,
  Shapes,
  SmilePlus,
  Waves,
  type LucideIcon,
} from 'lucide-react'
import { cn } from '@/components/ui/button'
import type { ActivityCategory } from '../_views/therapist/types'
import { CATEGORY_BG } from '../_views/therapist/constants'

const icons: Record<ActivityCategory, LucideIcon> = {
  Comunicación: MessageCircle,
  Autonomía: Hand,
  'Regulación emocional': SmilePlus,
  'Habilidades sociales': Puzzle,
  Motricidad: Shapes,
  Sensorial: Waves,
  Rutinas: CalendarCheck,
}

export function CategoryIcon({
  category,
  showLabel = false,
  className,
}: {
  category: ActivityCategory
  showLabel?: boolean
  className?: string
}) {
  const Icon = icons[category]

  return (
    <span
      className={cn(
        'inline-flex max-w-full items-center gap-2 rounded-md px-2.5 py-1 text-xs font-semibold ring-1',
        CATEGORY_BG[category],
        className,
      )}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden />
      {showLabel && <span className="truncate">{category}</span>}
      <span className="sr-only">{category}</span>
    </span>
  )
}
