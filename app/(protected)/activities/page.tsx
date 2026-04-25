import CarerActivitiesView from './components/carer-activities-view'

// MOCK temporal
const ROLE = 'carer'

export default function ActivitiesPage() {
  if (ROLE === 'carer') return <CarerActivitiesView />

  return null
}
