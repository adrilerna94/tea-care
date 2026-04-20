import AdminUsersClient from './components/admin-users-client'
import { getUsers } from './data'

export default async function AdminUsersPage() {
  const users = await getUsers()
  //const users: User[] = []

  return (
    <section className="min-w-0 max-w-full p-6">
      <AdminUsersClient initialUsers={users} />
    </section>
  )
}
