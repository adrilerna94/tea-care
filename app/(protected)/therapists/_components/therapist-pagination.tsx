'use client'

import { Pagination } from '@/components/ui/pagination'
import { useTherapistFilters } from '../hooks/use-therapist-filters'
import type { TherapistsApiResponse } from '../types'

export type TherapistPaginationProps = {
  pagination: TherapistsApiResponse['pagination']
}

export function TherapistPagination({ pagination }: TherapistPaginationProps) {
  const { setPage, isPending } = useTherapistFilters()

  if (pagination.totalPages <= 1) return null

  return (
    <Pagination
      page={pagination.page}
      totalPages={pagination.totalPages}
      onChange={setPage}
      disabled={isPending}
    />
  )
}

export default TherapistPagination
