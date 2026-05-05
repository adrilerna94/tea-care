import { getInitials } from '../utils'

interface ActivityAvatarProps {
  fullName: string
  bgColor?: string
  size?: 'xs' | 'sm' | 'md'
}

const SIZE_CLASSES = {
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
      className={`${SIZE_CLASSES[size]} ${bgColor} rounded-full text-white font-semibold flex items-center justify-center shrink-0`}
      aria-hidden="true"
    >
      {getInitials(fullName)}
    </div>
  )
}
