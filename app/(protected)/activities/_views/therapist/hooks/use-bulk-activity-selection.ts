'use client'

import { useState, useCallback } from 'react'
import type { TherapistActivityView } from '../../../types'

export function useBulkActivitySelection() {
  const [selectedActivityIds, setSelectedActivityIds] = useState<Set<string>>(new Set())

  const toggleActivity = useCallback((id: string) => {
    setSelectedActivityIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }, [])

  const toggleAll = useCallback((activities: TherapistActivityView[]) => {
    setSelectedActivityIds((prev) => {
      const allIds = activities.map((a) => a.activityId)
      const allSelected = allIds.every((id) => prev.has(id))
      if (allSelected) return new Set()
      return new Set(allIds)
    })
  }, [])

  const clearSelection = useCallback(() => {
    setSelectedActivityIds(new Set())
  }, [])

  const selectedCount = selectedActivityIds.size

  return {
    selectedActivityIds,
    toggleActivity,
    toggleAll,
    clearSelection,
    selectedCount,
  }
}
