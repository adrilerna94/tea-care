import type { CarerActivity } from '../../types'

interface CarerActivitiesViewProps {
  initialActivities: CarerActivity[]
}

export function CarerActivitiesView(_props: CarerActivitiesViewProps) {
  return <div className="p-8 text-sm text-slate-500">Carer view (próximamente)</div>
}
