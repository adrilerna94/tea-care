import { Trash2 } from 'lucide-react'
import { cn } from '@/components/ui/button'

export type DeleteButtonProps = {
  onClick: () => void
  ariaLabel?: string
  size?: 'sm' | 'md'
  className?: string
}

const base =
  'inline-flex shrink-0 items-center justify-center border border-red-200/80 bg-red-50 text-red-600 transition hover:bg-red-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300'

const sizeClasses = {
  sm: 'h-9 w-9 rounded-lg',
  md: 'h-8 w-8 md:h-10 md:w-10 rounded-xl',
}

export function DeleteButton({
  onClick,
  ariaLabel = 'Eliminar',
  size = 'md',
  className,
}: DeleteButtonProps) {
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      onClick={onClick}
      className={cn(base, sizeClasses[size], className)}
    >
      <Trash2
        className={size === 'sm' ? 'h-4 w-4' : 'h-4 w-4 md:h-5 md:w-5'}
        strokeWidth={2}
        aria-hidden
      />
    </button>
  )
}

export default DeleteButton
