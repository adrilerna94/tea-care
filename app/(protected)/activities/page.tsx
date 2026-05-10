import { CarerActivitiesClient } from './_views/carer/components/carer-activities-client'
import { getSession, getUserId } from '@/server/auth/session'
import { TherapistActivitiesView } from './_views/therapist'
import {
  getTherapistActivities,
  getTherapistCarersWithChildren,
} from './_views/therapist/data'
import { getCarerActivities } from './data'
import { redirect } from 'next/navigation'

export default async function ActivitiesPage() {
  const session = await getSession()
  const role = session?.role

  if (!session) redirect('/access-denied')

  if (role === 'carer') {
    const carerId = await getUserId()
    console.log(carerId)
    console.log(String(carerId))
    if (carerId === null) redirect('/access-denied')
    const activities = await getCarerActivities(String(carerId))
    return (
      <CarerActivitiesClient
        initialActivities={activities}
        carerId={String(carerId)}
        currentUserName={session.userName}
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
