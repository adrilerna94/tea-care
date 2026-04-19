import { mockCategories } from './data'
import CategoriesAdminSection from './components/categories-admin-section'

export default function AdminCategoriesPage() {
  return (
    <section className="p-6">
      <CategoriesAdminSection initialCategories={mockCategories} />
    </section>
  )
}
