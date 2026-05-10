import { getActivities, getAdminActivities } from './data'
import { getCategories } from '@/app/(protected)/admin/categories/data'
import AdminActivitiesView from './components/admin-activities-view'

export default async function ActivitiesPage() {
  const [adminActivities, activities, categories] = await Promise.all([
    getAdminActivities(),
    getActivities(),
    getCategories(),
  ])
  return (
    <section className="p-6">
      <AdminActivitiesView
        adminActivities={adminActivities}
        activities={activities}
        categoryOptions={categories}
      />
    </section>
  )
}
