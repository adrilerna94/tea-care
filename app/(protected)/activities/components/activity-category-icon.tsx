import {
  Droplets,
  Shirt,
  Utensils,
  Footprints,
  MessageCircle,
  BookOpen,
  type LucideIcon,
} from 'lucide-react'
import { cn } from '@/components/ui/button'
import { getCategoryColors } from '../types'

interface ActivityCategoryIconProps {
  categoryName: string
  size?: 'sm' | 'md' | 'lg'
}

const ICON_MAP: Record<string, LucideIcon> = {
  'Higiene personal': Droplets,
  Vestirse: Shirt,
  Alimentación: Utensils,
  Movilidad: Footprints,
  Comunicación: MessageCircle,
}

const SIZE_MAP = {
  sm: 'w-8 h-8',
  md: 'w-10 h-10',
  lg: 'w-14 h-14',
}

const ICON_SIZE_MAP = {
  sm: 'w-4 h-4',
  md: 'w-5 h-5',
  lg: 'w-7 h-7',
}

export function ActivityCategoryIcon({
  categoryName,
  size = 'md',
}: ActivityCategoryIconProps) {
  const Icon = ICON_MAP[categoryName] ?? BookOpen
  const { bg, fg } = getCategoryColors(categoryName)
  return (
    <div
      className={cn(
        'rounded-full flex items-center justify-center shrink-0',
        SIZE_MAP[size],
        bg,
      )}
    >
      <Icon className={cn(ICON_SIZE_MAP[size], fg)} strokeWidth={2} aria-hidden />
    </div>
  )
}
