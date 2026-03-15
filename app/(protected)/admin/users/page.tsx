import { mockUsers } from './data'
import UsersTable from './components/users-table'
import UsersHeader from './components/users-header'
import UsersFilters from './components/users-filters'

export default function AdminUsersPage() {
  return (
    <section className="p-6">
      <UsersHeader />
      <UsersFilters />

      <div className="mt-6">
        <UsersTable users={mockUsers} />
      </div>
    </section>
  )
}

{
  /*
export default function AdminUsersPage() {
  return (
    <div className="px-6 py-10">
      <h1 className="text-2xl font-bold">Usuarios (Admin)</h1>
      <p className="mt-2 text-slate-600">Ruta protegida admin.</p>
    </div>
  )
}*/
}
