'use client'

import { useParams } from 'next/navigation'
import { mockActivities } from '../../admin/activities/data'
import ActivityDetailCarer from '../components/activity-detail-carer'

export default function ActivityDetailPage() {
  const { id } = useParams()

  const activity = mockActivities.find((a) => a.id === Number(id))

  if (!activity) return <p>No encontrada</p>

  return (
    <section className="p-6">
      <ActivityDetailCarer activity={activity} />
    </section>
  )
}
