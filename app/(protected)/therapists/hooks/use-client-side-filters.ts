'use client'

import { useMemo, useState } from 'react'
import type { Therapist } from '../types'

export function useClientSideFilters(therapists: Therapist[], favIds: string[]) {
  const [query, setQuery] = useState('')
  const [favsOnly, setFavsOnly] = useState(false)

  const filtered = useMemo(() => {
    return therapists.filter((t) => {
      if (favsOnly && !favIds.includes(t.id)) return false
      if (query.trim()) {
        const q = query.trim().toLowerCase()
        const haystack = `${t.fullName} ${t.specialty} ${t.city}`.toLowerCase()
        if (!haystack.includes(q)) return false
      }
      return true
    })
  }, [therapists, favIds, query, favsOnly])

  return { query, setQuery, favsOnly, setFavsOnly, filtered }
}
