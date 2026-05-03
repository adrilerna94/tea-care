import TherapistActivitiesView from './_views/therapist'
import { getSession } from '@/server/auth/session'

function CarerActivitiesPlaceholder() {
  return (
    <div className="pt-12 pl-12">
      <h1>
        <strong>CARER ACTIVITIES VIEW</strong>
      </h1>
    </div>
  )
}

export default async function ActivitiesPage() {
  const session = await getSession()

  if (session?.role === 'therapist') {
    return <TherapistActivitiesView />
  }

  return <CarerActivitiesPlaceholder />
}
