'use client'

import { useCallback, useTransition } from 'react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import type { TherapistModality, TherapistView } from '../types'

type Patch = Record<string, string | undefined>

export function useTherapistFilters() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [isPending, startTransition] = useTransition()

  const buildUrl = useCallback(
    (patch: Patch) => {
      const next = new URLSearchParams(searchParams.toString())
      for (const [key, value] of Object.entries(patch)) {
        if (value === undefined || value === '') next.delete(key)
        else next.set(key, value)
      }
      if (Object.keys(patch).some((k) => k !== 'page')) next.delete('page')
      const qs = next.toString()
      return qs ? `${pathname}?${qs}` : pathname
    },
    [pathname, searchParams],
  )

  const push = useCallback(
    (patch: Patch) => {
      startTransition(() => {
        router.push(buildUrl(patch), { scroll: false })
      })
    },
    [buildUrl, router],
  )

  const setCity = (city?: string) => push({ city })
  const setModality = (modality?: TherapistModality) => push({ modality })
  const setView = (view: TherapistView) => push({ view })
  const setPage = (page: number) => push({ page: String(page) })
  const reset = () => {
    startTransition(() => {
      router.push(pathname)
    })
  }

  const cityValue = searchParams.get('city') ?? undefined
  const modalityRaw = searchParams.get('modality')
  const modalityValue =
    modalityRaw === 'Presencial' || modalityRaw === 'Online' || modalityRaw === 'Híbrido'
      ? modalityRaw
      : undefined
  const viewRaw = searchParams.get('view')
  const viewValue: TherapistView = viewRaw === 'map' ? 'map' : 'directory'
  const pageValue = Number(searchParams.get('page') ?? 1) || 1

  return {
    city: cityValue,
    modality: modalityValue,
    view: viewValue,
    page: pageValue,
    setCity,
    setModality,
    setView,
    setPage,
    reset,
    isPending,
  }
}
