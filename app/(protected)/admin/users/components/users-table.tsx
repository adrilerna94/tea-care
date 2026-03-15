import { Button } from '@/components/ui/button'
import { Pencil, Trash2 } from 'lucide-react'
import type { AdminUser } from '../types'
import UserStatusBadge from './user-status-badge'

interface UsersTableProps {
  users: AdminUser[]
}

export default function UsersTable({ users }: UsersTableProps) {
  return (
    <>
      <div className="space-y-4 md:hidden">
        {users.map((user) => (
          <article
            key={user.id}
            className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="text-lg font-bold text-slate-900">{user.fullName}</h3>
                <p className="mt-1 break-words text-sm text-slate-500">{user.email}</p>
              </div>

              <div className="flex shrink-0 gap-2">
                <Button
                  variant="ghost"
                  className="flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 p-0"
                  aria-label="Editar usuario"
                >
                  <Pencil
                    strokeWidth={2.2}
                    style={{
                      width: 22,
                      height: 22,
                      minWidth: 22,
                      minHeight: 22,
                      display: 'block',
                    }}
                  />
                </Button>

                <Button
                  variant="ghost"
                  className="flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 p-0 text-red-600 hover:bg-red-50 hover:text-red-700"
                  aria-label="Borrar usuario"
                >
                  <Trash2
                    strokeWidth={2.2}
                    style={{
                      width: 22,
                      height: 22,
                      minWidth: 22,
                      minHeight: 22,
                      display: 'block',
                    }}
                  />
                </Button>
              </div>
            </div>

            <div className="mt-4 border-t border-slate-100 pt-4">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm text-slate-600">
                  <span className="font-medium">Rol:</span>{' '}
                  <span className="capitalize">
                    {user.role === 'admin'
                      ? 'Admin'
                      : user.role === 'therapist'
                        ? 'Terapeuta'
                        : 'Cuidador'}
                  </span>
                </p>

                <UserStatusBadge status={user.status} />
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="hidden md:block">
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="min-w-full text-left">
              <thead className="bg-slate-50">
                <tr className="text-sm text-slate-500">
                  <th className="px-6 py-4 font-medium">Nombre</th>
                  <th className="px-6 py-4 font-medium">Email</th>
                  <th className="px-6 py-4 font-medium">Rol</th>
                  <th className="px-6 py-4 font-medium">Estado</th>
                  <th className="px-6 py-4 font-medium">Acciones</th>
                </tr>
              </thead>

              <tbody>
                {users.map((user) => (
                  <tr
                    key={user.id}
                    className="border-t border-slate-100 text-sm text-slate-700"
                  >
                    <td className="px-6 py-4 font-medium text-slate-900">
                      {user.fullName}
                    </td>
                    <td className="px-6 py-4">{user.email}</td>
                    <td className="px-6 py-4 capitalize">
                      {user.role === 'admin'
                        ? 'Admin'
                        : user.role === 'therapist'
                          ? 'Terapeuta'
                          : 'Cuidador'}
                    </td>
                    <td className="px-6 py-4">
                      <UserStatusBadge status={user.status} />
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <Button variant="ghost" className="px-3 py-1.5">
                          Editar
                        </Button>
                        <Button
                          variant="ghost"
                          className="px-3 py-1.5 text-red-600 hover:bg-red-50 hover:text-red-700"
                        >
                          Borrar
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  )
}
