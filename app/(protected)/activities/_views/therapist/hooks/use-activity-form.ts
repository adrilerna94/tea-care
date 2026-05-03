'use client'

import { useEffect, useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { activitySchema } from '../schemas/activity-schema'
import type { Activity, ActivityFormValues } from '../types'

export const emptyActivityFormValues: ActivityFormValues = {
  title: '',
  category: 'Comunicación',
  objective: '',
  fullDescription: '',
  steps: '',
  materials: '',
  estimatedMinutes: 15,
  difficulty: 'Baja',
  ageRange: '4-8 años',
}

export function activityToFormValues(activity?: Activity | null): ActivityFormValues {
  if (!activity) return emptyActivityFormValues

  return {
    title: activity.title,
    category: activity.category,
    objective: activity.objective,
    fullDescription: activity.fullDescription,
    steps: activity.steps,
    materials: activity.materials,
    estimatedMinutes: activity.estimatedMinutes,
    difficulty: activity.difficulty,
    ageRange: activity.ageRange,
  }
}

export function useActivityForm(activity?: Activity | null) {
  const defaultValues = useMemo(() => activityToFormValues(activity), [activity])
  const form = useForm<ActivityFormValues>({
    resolver: zodResolver(activitySchema),
    defaultValues,
    mode: 'onTouched',
    reValidateMode: 'onChange',
  })

  useEffect(() => {
    form.reset(defaultValues)
  }, [defaultValues, form])

  return form
}
