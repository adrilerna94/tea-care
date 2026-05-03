import { CarerActivitiesView } from './_views/carer'
import TherapistActivitiesView from './_views/therapist'
import { getSession } from '@/server/auth/session'
import { getCarerActivities } from './data'

export default async function ActivitiesPage() {
  const session = await getSession()

  if (session?.role === 'therapist') {
    return <TherapistActivitiesView />
  } else if (session?.role === 'carer') {
    const carerActivities = await getCarerActivities(String(session.sub))
    return <CarerActivitiesView initialActivities={carerActivities} />
  }
}
