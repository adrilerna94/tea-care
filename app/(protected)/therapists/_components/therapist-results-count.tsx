'use client'

import type { TherapistsApiResponse } from '../types'
import { useTherapistFilters } from '../hooks/use-therapist-filters'
import { useTherapistFiltersContext } from './therapist-filters-provider'

export type TherapistResultsCountProps = {
  pagination: TherapistsApiResponse['pagination']
}

export function TherapistResultsCount({ pagination }: TherapistResultsCountProps) {
  const { view } = useTherapistFilters()
  const { filtered } = useTherapistFiltersContext()

  if (view === 'map') {
    return (
      <p className="text-sm text-slate-600">
        <span className="font-semibold text-slate-900">{filtered.length}</span> terapeutas
        en el mapa
      </p>
    )
  }

  const start =
    pagination.totalItems === 0 ? 0 : (pagination.page - 1) * pagination.pageSize + 1
  const end = Math.min(pagination.page * pagination.pageSize, pagination.totalItems)

  return (
    <p className="text-sm text-slate-600">
      Mostrando{' '}
      <span className="font-semibold text-slate-900">
        {start}–{end}
      </span>{' '}
      de <span className="font-semibold text-slate-900">{pagination.totalItems}</span>{' '}
      terapeutas
    </p>
  )
}

export default TherapistResultsCount
