'use client'

import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import type { Therapist } from '../types'

type FiltersContextValue = {
  query: string
  setQuery: (q: string) => void
  favsOnly: boolean
  setFavsOnly: (v: boolean) => void
  filtered: Therapist[]
  totalBeforeClientFilter: number
}

const FiltersContext = createContext<FiltersContextValue | null>(null)

export type TherapistFiltersProviderProps = {
  therapists: Therapist[]
  favIds: string[]
  children: ReactNode
}

export function TherapistFiltersProvider({
  therapists,
  favIds,
  children,
}: TherapistFiltersProviderProps) {
  const [query, setQuery] = useState('')
  const [favsOnly, setFavsOnly] = useState(false)

  const filtered = useMemo(() => {
    return (therapists ?? []).filter((t) => {
      if (favsOnly && !favIds.includes(t.id)) return false
      if (query.trim()) {
        const q = query.trim().toLowerCase()
        const haystack = `${t.fullName} ${t.specialty} ${t.city}`.toLowerCase()
        if (!haystack.includes(q)) return false
      }
      return true
    })
  }, [therapists, favIds, query, favsOnly])

  const value = useMemo<FiltersContextValue>(
    () => ({
      query,
      setQuery,
      favsOnly,
      setFavsOnly,
      filtered,
      totalBeforeClientFilter: (therapists ?? []).length,
    }),
    [query, favsOnly, filtered, therapists.length],
  )

  return <FiltersContext.Provider value={value}>{children}</FiltersContext.Provider>
}

export function useTherapistFiltersContext(): FiltersContextValue {
  const ctx = useContext(FiltersContext)
  if (!ctx) {
    throw new Error(
      'useTherapistFiltersContext debe usarse dentro de TherapistFiltersProvider',
    )
  }
  return ctx
}
