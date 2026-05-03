'use client'

import { useCallback, useOptimistic, useTransition } from 'react'
import { useToast } from '@/hooks/use-toast'
import { toggleFavoriteAction } from '../../../actions'
import type { CarerActivity } from '../../../_shared/types'

interface OptimisticPayload {
  id: string
  isFavorite: boolean
}

export function useFavoriteToggle(activities: CarerActivity[]) {
  const [isPending, startTransition] = useTransition()
  const { toast } = useToast()

  const [optimisticActivities, setOptimistic] = useOptimistic<
    CarerActivity[],
    OptimisticPayload
  >(activities, (state, payload) =>
    state.map((a) =>
      a.userActivityId === payload.id ? { ...a, isFavorite: payload.isFavorite } : a,
    ),
  )

  const toggleFavorite = useCallback(
    (userActivityId: string, currentValue: boolean) => {
      const next = !currentValue
      startTransition(async () => {
        setOptimistic({ id: userActivityId, isFavorite: next })
        const result = await toggleFavoriteAction(userActivityId, next)
        if (result.success) {
          toast({
            title: next ? 'Añadido a favoritos' : 'Eliminado de favoritos',
            variant: 'success',
          })
        } else {
          toast({
            title: 'No se pudo actualizar el favorito',
            description: result.globalError,
            variant: 'error',
          })
        }
      })
    },
    [setOptimistic, toast],
  )

  return { optimisticActivities, toggleFavorite, isPending }
}
