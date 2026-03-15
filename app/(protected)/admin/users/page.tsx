import { mockUsers } from './data'

export default function AdminUsersPage() {
  return (
    <section className="p-6">
      <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">Users</h1>

      <p className="mt-2 text-sm text-slate-500">Total mock users: {mockUsers.length}</p>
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
