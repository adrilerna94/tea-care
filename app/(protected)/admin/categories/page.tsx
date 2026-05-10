import { getCategories } from './data'
import CategoriesAdminSection from './components/categories-admin-section'

export default async function AdminCategoriesPage() {
  const categories = await getCategories()
  return (
    <section className="p-6">
      <CategoriesAdminSection initialCategories={categories} />
    </section>
  )
}
