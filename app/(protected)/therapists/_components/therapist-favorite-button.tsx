'use client'

import { useOptimistic, useTransition } from 'react'
import { Star } from 'lucide-react'
import { cn } from '@/components/ui/button'
import { toggleFavoriteAction } from '../actions'

export type TherapistFavoriteButtonProps = {
  therapistId: string
  initialIsFavorite: boolean
}

export function TherapistFavoriteButton({
  therapistId,
  initialIsFavorite,
}: TherapistFavoriteButtonProps) {
  const [optimistic, setOptimistic] = useOptimistic(
    initialIsFavorite,
    (_state, next: boolean) => next,
  )
  const [, startTransition] = useTransition()

  const handleClick = () => {
    startTransition(() => {
      setOptimistic(!optimistic)
      void toggleFavoriteAction(therapistId)
    })
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={optimistic ? 'Quitar de favoritos' : 'Añadir a favoritos'}
      aria-pressed={optimistic}
      className="grid size-8 place-items-center rounded-full bg-white/95 shadow-sm transition hover:bg-white"
    >
      <Star
        className={cn(
          'size-4',
          optimistic ? 'fill-amber-500 text-amber-500' : 'text-slate-400',
        )}
        aria-hidden
      />
    </button>
  )
}

export default TherapistFavoriteButton
