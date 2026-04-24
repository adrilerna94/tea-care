import AdminRolesClient from './components/admin-roles-client'
import { getRoles } from './data'

export default async function AdminRolesPage() {
  const roles = await getRoles()
  // const roles: Role[] = []

  return (
    <section className="min-w-0 max-w-full p-6">
      <AdminRolesClient initialRoles={roles} />
    </section>
  )
}
