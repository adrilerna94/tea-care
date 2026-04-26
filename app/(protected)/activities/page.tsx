import CarerActivitiesView from './components/carer-activities-view'

// MOCK temporal
const ROLE = 'carer'

export default function ActivitiesPage() {
  if (ROLE === 'carer') {
    return (
      <div className="p-6">
        <CarerActivitiesView />
      </div>
    )
  }

  return null
}
