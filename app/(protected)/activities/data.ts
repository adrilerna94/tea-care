import 'server-only'

import type { CarerActivity } from './_shared/types'
import { MOCK_CARER_ACTIVITIES } from './_views/carer/constants'

// TODO: replace with apiFetch('/carers/{carerId}/activities') once the backend ships.
export async function getCarerActivities(carerId: string): Promise<CarerActivity[]> {
  if (process.env.NODE_ENV !== 'production') {
    console.debug('getCarerActivities stub', { carerId })
  }
  return MOCK_CARER_ACTIVITIES
}

// TODO: replace with apiFetch('/carers/activities/{userActivityId}') once the backend ships.
export async function getCarerActivityById(
  userActivityId: string,
): Promise<CarerActivity | null> {
  return MOCK_CARER_ACTIVITIES.find((a) => a.userActivityId === userActivityId) ?? null
}
