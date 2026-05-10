import { Pencil } from 'lucide-react'
import { cn } from '@/components/ui/button'

export type EditButtonProps = {
  onClick: () => void
  ariaLabel?: string
  size?: 'sm' | 'md'
  className?: string
}

const base =
  'inline-flex shrink-0 items-center justify-center border border-slate-200/90 bg-slate-50 text-slate-700 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400'

const sizeClasses = {
  sm: 'h-9 w-9 rounded-lg',
  md: 'h-8 w-8 md:h-10 md:w-10 rounded-xl',
}

export function EditButton({
  onClick,
  ariaLabel = 'Editar',
  size = 'md',
  className,
}: EditButtonProps) {
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      onClick={onClick}
      className={cn(base, sizeClasses[size], className)}
    >
      <Pencil
        className={size === 'sm' ? 'h-4 w-4' : 'h-4 w-4 md:h-5 md:w-5'}
        strokeWidth={2}
        aria-hidden
      />
    </button>
  )
}

export default EditButton
