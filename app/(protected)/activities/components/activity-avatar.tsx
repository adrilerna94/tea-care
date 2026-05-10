import { cn } from '@/components/ui/button'
import { getInitials } from '../types'

interface ActivityAvatarProps {
  fullName: string
  bgColor?: string
  size?: 'xs' | 'sm' | 'md'
}

const SIZE_MAP = {
  xs: 'w-6 h-6 text-xs',
  sm: 'w-8 h-8 text-sm',
  md: 'w-10 h-10 text-base',
}

export function ActivityAvatar({
  fullName,
  bgColor = 'bg-teal-600',
  size = 'md',
}: ActivityAvatarProps) {
  return (
    <div
      className={cn(
        'rounded-full flex items-center justify-center shrink-0 text-white font-semibold',
        SIZE_MAP[size],
        bgColor,
      )}
    >
      {getInitials(fullName)}
    </div>
  )
}
