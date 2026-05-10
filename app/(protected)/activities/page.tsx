import { CarerActivitiesClient } from './_views/carer/components/carer-activities-client'
import { getSession } from '@/server/auth/session'
import { TherapistActivitiesView } from './_views/therapist'
import {
  getTherapistActivities,
  getTherapistCarersWithChildren,
} from './_views/therapist/data'
import { getCarerActivities } from './data'
import { redirect } from 'next/navigation'

const MOCK_SESSION = {
  userActivityId: 'ua-001',
  activityId: 'act-001',
  carerId: 'carer-001',
}

export default async function ActivitiesPage() {
  const session = await getSession()
  const role = session?.role

  if (!session) redirect('/access-denied')

  if (role === 'carer') {
    const activities = await getCarerActivities(MOCK_SESSION.carerId)
    return (
      <CarerActivitiesClient
        initialActivities={activities}
        carerId={MOCK_SESSION.carerId}
      />
    )
  }

  if (role === 'therapist') {
    const [activities, carersWithChildren] = await Promise.all([
      getTherapistActivities(),
      getTherapistCarersWithChildren(),
    ])
    return (
      <TherapistActivitiesView
        initialActivities={activities}
        carersWithChildren={carersWithChildren}
      />
    )
  }
}
