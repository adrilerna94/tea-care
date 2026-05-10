import AdminUsersClient from './components/admin-users-client'
import { getUsers } from './data'
import { getRoles } from '../roles/data'
import {
  normalizeApiRoleToFilter,
  ROLE_DISPLAY_LABELS,
  type UserRole,
  type RoleFilterOption,
} from './types'

export default async function AdminUsersPage() {
  const [users, roles] = await Promise.all([getUsers(), getRoles()])

  const seenValues = new Set<string>()
  const roleOptions: RoleFilterOption[] = [{ value: 'all', label: 'Todos los roles' }]
  for (const role of roles) {
    const normalized = normalizeApiRoleToFilter(role.name)
    const value = normalized !== 'all' ? normalized : role.name
    if (seenValues.has(value)) continue
    seenValues.add(value)
    const label =
      normalized !== 'all' ? ROLE_DISPLAY_LABELS[normalized as UserRole] : role.name
    roleOptions.push({ value, label })
  }

  return (
    <section className="min-w-0 max-w-full p-6">
      <AdminUsersClient initialUsers={users} roleOptions={roleOptions} />
    </section>
  )
}
