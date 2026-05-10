import { cn } from '@/components/ui/button'
import { getInitials } from '../utils'

export interface ActivityAvatarProps {
  fullName: string
  bgColor?: string
  size?: 'xs' | 'sm' | 'md'
  className?: string
}

const SIZE_MAP = {
  xs: 'h-6 w-6 text-[10px]',
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
} as const

export function ActivityAvatar({
  fullName,
  bgColor = 'bg-teal-600',
  size = 'sm',
  className,
}: ActivityAvatarProps) {
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-full font-semibold text-white',
        bgColor,
        SIZE_MAP[size],
        className,
      )}
      aria-hidden
    >
      {getInitials(fullName)}
    </span>
  )
}
