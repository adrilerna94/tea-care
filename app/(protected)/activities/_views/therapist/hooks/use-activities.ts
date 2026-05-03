'use client'

import { useDeferredValue, useMemo, useOptimistic, useState, useTransition } from 'react'
import { toast } from 'sonner'
import {
  createActivityAction,
  deleteActivityAction,
  toggleFavoriteAction,
  updateActivityAction,
} from '../actions'
import type {
  Activity,
  ActivityFilters,
  ActivityFormValues,
  ActivityStats,
} from '../types'

type OptimisticAction = { type: 'favorite'; id: string }

function applyOptimistic(current: Activity[], action: OptimisticAction): Activity[] {
  if (action.type === 'favorite') {
    return current.map((activity) => {
      if (activity.id !== action.id) return activity
      const nextFavorite = !activity.isFavorite
      return {
        ...activity,
        isFavorite: nextFavorite,
        favoritesCount: Math.max(0, activity.favoritesCount + (nextFavorite ? 1 : -1)),
      }
    })
  }

  return current
}

function createLocalActivity(values: ActivityFormValues): Activity {
  const now = new Date().toISOString()
  const id =
    typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? crypto.randomUUID()
      : `local-${Date.now()}`

  return {
    id,
    ...values,
    createdAt: now,
    updatedAt: now,
    createdBy: 'Equipo terapéutico',
    isFavorite: false,
    favoritesCount: 0,
    assignedCount: 0,
    completedCount: 0,
    totalLogs: 0,
    averageAdherence: 0,
  }
}

export function useActivities(initialActivities: Activity[], filters: ActivityFilters) {
  const [activities, setActivities] = useState(initialActivities)
  const [optimisticActivities, addOptimisticActivity] = useOptimistic(
    activities,
    applyOptimistic,
  )
  const [isPending, startTransition] = useTransition()
  const deferredSearch = useDeferredValue(filters.search)

  const filteredActivities = useMemo(() => {
    const query = deferredSearch.trim().toLowerCase()
    return optimisticActivities.filter((activity) => {
      const matchesSearch =
        !query ||
        `${activity.title} ${activity.category} ${activity.objective} ${activity.materials}`
          .toLowerCase()
          .includes(query)
      const matchesCategory =
        filters.category === 'all' || activity.category === filters.category
      const matchesDifficulty =
        filters.difficulty === 'all' || activity.difficulty === filters.difficulty
      const matchesFavorite = !filters.favoritesOnly || activity.isFavorite

      return matchesSearch && matchesCategory && matchesDifficulty && matchesFavorite
    })
  }, [
    deferredSearch,
    filters.category,
    filters.difficulty,
    filters.favoritesOnly,
    optimisticActivities,
  ])

  const stats = useMemo<ActivityStats>(() => {
    const totalActivities = optimisticActivities.length
    const assignedCount = optimisticActivities.reduce(
      (sum, item) => sum + item.assignedCount,
      0,
    )
    const completedCount = optimisticActivities.reduce(
      (sum, item) => sum + item.completedCount,
      0,
    )
    const totalLogs = optimisticActivities.reduce((sum, item) => sum + item.totalLogs, 0)
    const adherenceSource = optimisticActivities.filter((item) => item.totalLogs > 0)
    const averageAdherence = adherenceSource.length
      ? Math.round(
          adherenceSource.reduce((sum, item) => sum + item.averageAdherence, 0) /
            adherenceSource.length,
        )
      : 0

    return {
      totalActivities,
      favoriteActivities: optimisticActivities.filter((item) => item.isFavorite).length,
      assignedCount,
      completionRate: assignedCount
        ? Math.round((completedCount / assignedCount) * 100)
        : 0,
      totalLogs,
      averageAdherence,
    }
  }, [optimisticActivities])

  const createActivity = (values: ActivityFormValues, onSuccess?: () => void) => {
    startTransition(async () => {
      const localActivity = createLocalActivity(values)
      setActivities((current) => [localActivity, ...current])
      const result = await createActivityAction(values)
      if (!result.success) {
        setActivities((current) => current.filter((item) => item.id !== localActivity.id))
        toast.error(result.error ?? 'No se pudo crear la actividad')
        return
      }
      toast.success('Actividad creada')
      onSuccess?.()
    })
  }

  const updateActivity = (
    id: string,
    values: ActivityFormValues,
    onSuccess?: () => void,
  ) => {
    const previous = activities
    startTransition(async () => {
      setActivities((current) =>
        current.map((item) =>
          item.id === id
            ? { ...item, ...values, updatedAt: new Date().toISOString() }
            : item,
        ),
      )
      const result = await updateActivityAction(id, values)
      if (!result.success) {
        setActivities(previous)
        toast.error(result.error ?? 'No se pudo guardar la actividad')
        return
      }
      toast.success('Actividad actualizada')
      onSuccess?.()
    })
  }

  const deleteActivity = (id: string, onSuccess?: () => void) => {
    const previous = activities
    startTransition(async () => {
      setActivities((current) => current.filter((item) => item.id !== id))
      const result = await deleteActivityAction(id)
      if (!result.success) {
        setActivities(previous)
        toast.error(result.error ?? 'No se pudo borrar la actividad')
        return
      }
      toast.success('Actividad borrada')
      onSuccess?.()
    })
  }

  const toggleFavorite = (id: string) => {
    startTransition(async () => {
      addOptimisticActivity({ type: 'favorite', id })
      setActivities((current) => applyOptimistic(current, { type: 'favorite', id }))
      const result = await toggleFavoriteAction(id)
      if (!result.success) {
        setActivities((current) => applyOptimistic(current, { type: 'favorite', id }))
        toast.error(result.error ?? 'No se pudo actualizar favorito')
        return
      }
      toast.success('Favoritos actualizados')
    })
  }

  return {
    activities: optimisticActivities,
    filteredActivities,
    stats,
    isPending,
    createActivity,
    updateActivity,
    deleteActivity,
    toggleFavorite,
  }
}
