import {
  Droplets,
  Footprints,
  MessageCircle,
  Shirt,
  Utensils,
  type LucideIcon,
} from 'lucide-react'
import { cn } from '@/components/ui/button'
import { getCategoryColors } from '../utils'

export interface ActivityCategoryIconProps {
  categoryName: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const ICON_MAP: Record<string, LucideIcon> = {
  'Higiene personal': Droplets,
  Vestirse: Shirt,
  Alimentación: Utensils,
  Movilidad: Footprints,
  Comunicación: MessageCircle,
}

const SIZE_MAP = {
  sm: { wrapper: 'h-8 w-8', icon: 'h-4 w-4' },
  md: { wrapper: 'h-10 w-10', icon: 'h-5 w-5' },
  lg: { wrapper: 'h-14 w-14', icon: 'h-7 w-7' },
} as const

export function ActivityCategoryIcon({
  categoryName,
  size = 'md',
  className,
}: ActivityCategoryIconProps) {
  const Icon = ICON_MAP[categoryName] ?? MessageCircle
  const { bg, fg } = getCategoryColors(categoryName)
  const sizes = SIZE_MAP[size]

  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-full',
        bg,
        sizes.wrapper,
        className,
      )}
      aria-hidden
    >
      <Icon className={cn(sizes.icon, fg)} strokeWidth={2} />
    </span>
  )
}
