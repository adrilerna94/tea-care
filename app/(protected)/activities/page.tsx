import { CarerActivitiesView } from './_views/carer'
import { getSession } from '@/server/auth/session'
import { getCarerActivities, getTherapistActivities } from './data'
import { TherapistActivitiesView } from './_views/therapist'

type UserRole = 'carer' | 'therapist'

// TODO: replace MOCK_SESSION with real auth session:

const MOCK_SESSION = { userId: 'therapist-001', role: 'therapist' as UserRole }

export default async function ActivitiesPage() {
  const role = (await getSession())?.role

  if (role === 'carer') {
    const activities = await getCarerActivities(MOCK_SESSION.userId)
    return <CarerActivitiesView initialActivities={activities} />
  }

  if (role === 'therapist') {
    const activities = await getTherapistActivities(MOCK_SESSION.userId)
    return (
      <TherapistActivitiesView
        initialActivities={activities}
        therapistId={MOCK_SESSION.userId}
      />
    )
  }

  // return (
  //   <div className="w-64 m-auto bg-blue-500 text-white p-4">
  //     <h1>THERAPIST ACTIVITIES VIEW UNDER CONSTRUCTION</h1>
  //   </div>
  // )
}
