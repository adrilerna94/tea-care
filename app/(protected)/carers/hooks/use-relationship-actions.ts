'use client'

import { useOptimistic, useTransition } from 'react'
import type { TherapistCarerView } from '@/types/api'
import { useToast } from '@/hooks/use-toast'
import { removeCarerRelationshipAction } from '../actions'

type Action =
  | { type: 'remove'; relationshipId: string }
  | { type: 'assign'; carer: TherapistCarerView }

function reducer(state: TherapistCarerView[], action: Action): TherapistCarerView[] {
  if (action.type === 'remove') {
    return state.filter((c) => c.relationshipId !== action.relationshipId)
  }
  if (action.type === 'assign') {
    return [...state, action.carer]
  }
  return state
}

export function useRelationshipActions(
  initialCarers: TherapistCarerView[],
  therapistId: string,
) {
  const [optimisticCarers, dispatch] = useOptimistic(initialCarers, reducer)
  const [isPending, startTransition] = useTransition()
  const { toast } = useToast()

  function removeRelationship(relationshipId: string) {
    startTransition(async () => {
      dispatch({ type: 'remove', relationshipId })
      const result = await removeCarerRelationshipAction(relationshipId)
      if (result.success) {
        toast({ title: 'Relación eliminada correctamente', variant: 'success' })
      } else {
        toast({ title: 'No se pudo eliminar la relación', variant: 'error' })
      }
    })
  }

  // The API call and toasts are handled by CarerAssignDialog/Drawer.
  // This only applies the optimistic UI update so the new carer appears immediately.
  function assignCarer(carerId: string, carerFullName: string) {
    const placeholder: TherapistCarerView = {
      relationshipId: crypto.randomUUID(),
      therapistId,
      therapistName: initialCarers[0]?.therapistName ?? '',
      carerId,
      carerUserName: carerId,
      carerEmail: '',
      carerFirstName: carerFullName.split(' ')[0] ?? carerFullName,
      carerLastName: carerFullName.split(' ').slice(1).join(' '),
      carerFullName,
      assignedAt: new Date().toISOString(),
      assignedBy: therapistId,
      totalAssignedActivities: 0,
      completedActivities: 0,
      inProgressActivities: 0,
      notCompletedActivities: 0,
      withHelpActivities: 0,
      progressPercentage: 0,
      isRelationshipActive: true,
      carerCity: null,
      carerProvince: null,
      carerPhone: null,
    }
    startTransition(() => {
      dispatch({ type: 'assign', carer: placeholder })
    })
  }

  return { optimisticCarers, removeRelationship, assignCarer, isPending }
}
