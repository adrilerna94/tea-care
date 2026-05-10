'use client'

import { useSearchParams } from 'next/navigation'
import { TherapistDirectorySkeleton } from './therapist-directory-skeleton'
import { TherapistMapSkeleton } from './therapist-map-skeleton'

export function ViewAwareSkeleton() {
  const searchParams = useSearchParams()
  return searchParams.get('view') === 'map' ? (
    <TherapistMapSkeleton />
  ) : (
    <TherapistDirectorySkeleton />
  )
}

export default ViewAwareSkeleton
