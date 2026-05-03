'use client'

import { TherapistActiveFilters } from './therapist-active-filters'
import { TherapistFavoritesToggle } from './therapist-favorites-toggle'
import { TherapistFilters } from './therapist-filters'
import { TherapistResultsCount } from './therapist-results-count'
import { TherapistSearchInput } from './therapist-search-input'
import { TherapistViewToggle } from './therapist-view-toggle'
import type { TherapistsApiResponse } from '../types'

export type TherapistDirectoryToolbarProps = {
  pagination: TherapistsApiResponse['pagination']
}

export function TherapistDirectoryToolbar({
  pagination,
}: TherapistDirectoryToolbarProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-3">
        <TherapistSearchInput />
        <TherapistFilters />
        <TherapistViewToggle />
        <TherapistFavoritesToggle />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <TherapistResultsCount pagination={pagination} />
        <TherapistActiveFilters />
      </div>
    </div>
  )
}

export default TherapistDirectoryToolbar
