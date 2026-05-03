import { ActivitiesClientWrapper } from './components/activities-client-wrapper'
import { getActivities } from './data'

export default async function TherapistActivitiesView() {
  const activities = await getActivities()

  return <ActivitiesClientWrapper initialActivities={activities} />
}
