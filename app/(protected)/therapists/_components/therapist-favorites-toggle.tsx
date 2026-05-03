'use client'

import { Star } from 'lucide-react'
import { cn } from '@/components/ui/button'
import { useTherapistFiltersContext } from './therapist-filters-provider'

export function TherapistFavoritesToggle() {
  const { favsOnly, setFavsOnly } = useTherapistFiltersContext()

  return (
    <button
      type="button"
      onClick={() => setFavsOnly(!favsOnly)}
      aria-pressed={favsOnly}
      aria-label={favsOnly ? 'Mostrar todos' : 'Mostrar solo favoritos'}
      className={cn(
        'inline-flex h-10 items-center gap-2 rounded-xl border px-3 text-sm font-medium transition',
        favsOnly
          ? 'border-amber-300 bg-amber-50 text-amber-700'
          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50',
      )}
    >
      <Star
        className={cn(
          'size-4',
          favsOnly ? 'fill-amber-500 text-amber-500' : 'text-slate-400',
        )}
        aria-hidden
      />
      Favoritos
    </button>
  )
}

export default TherapistFavoritesToggle
