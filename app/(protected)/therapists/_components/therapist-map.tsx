'use client'

import dynamic from 'next/dynamic'
import { Skeleton } from '@/components/ui/skeleton'
import type { Therapist } from '../types'

const TherapistMapInner = dynamic(() => import('./therapist-map-inner'), {
  ssr: false,
  loading: () => (
    <Skeleton className="h-[60vh] min-h-[420px] w-full rounded-2xl md:h-[600px]" />
  ),
})

export type TherapistMapProps = {
  therapists: Therapist[]
  favIds: string[]
}

export function TherapistMap(props: TherapistMapProps) {
  return <TherapistMapInner {...props} />
}

export default TherapistMap
