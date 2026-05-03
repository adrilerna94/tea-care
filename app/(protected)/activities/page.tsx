import { CarerActivitiesView } from './_views/carer'
import { getSession } from '@/server/auth/session'
import { TherapistActivitiesView } from './_views/therapist'
import {
  getTherapistActivities,
  getTherapistCarersWithChildren,
} from './_views/therapist/data'
import { getCarerActivities } from './data'

export default async function ActivitiesPage() {
  const session = await getSession()
  const role = session?.role

  if (role === 'carer') {
    const activities = await getCarerActivities(String(session?.sub))
    return <CarerActivitiesView initialActivities={activities} />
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
