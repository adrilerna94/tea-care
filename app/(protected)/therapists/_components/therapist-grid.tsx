'use client'

import { TherapistCard } from './therapist-card'
import { TherapistEmptyState } from './therapist-empty-state'
import { useTherapistFiltersContext } from './therapist-filters-provider'

export type TherapistGridProps = {
  favIds: string[]
}

export function TherapistGrid({ favIds }: TherapistGridProps) {
  const { filtered, totalBeforeClientFilter } = useTherapistFiltersContext()

  if (totalBeforeClientFilter === 0) return <TherapistEmptyState variant="empty" />
  if (filtered.length === 0) return <TherapistEmptyState variant="filtered" />

  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {filtered.map((t) => (
        <li key={t.id}>
          <TherapistCard therapist={t} isFavorite={favIds.includes(t.id)} />
        </li>
      ))}
    </ul>
  )
}

export default TherapistGrid
