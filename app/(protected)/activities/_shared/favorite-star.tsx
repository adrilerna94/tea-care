'use client'

import { Star } from 'lucide-react'
import { cn } from '@/components/ui/button'

export function FavoriteStar({
  active,
  onClick,
  disabled,
}: {
  active: boolean
  onClick?: () => void
  disabled?: boolean
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={active}
      aria-label={active ? 'Quitar de favoritos' : 'Marcar como favorita'}
      className="grid h-9 w-9 shrink-0 place-items-center rounded-md text-slate-400 transition hover:bg-amber-50 hover:text-amber-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 disabled:pointer-events-none disabled:opacity-50"
    >
      <Star
        className={cn('h-5 w-5', active && 'fill-amber-400 text-amber-500')}
        strokeWidth={2.2}
      />
    </button>
  )
}
