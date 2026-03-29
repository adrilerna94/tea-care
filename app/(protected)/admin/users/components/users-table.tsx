'use client'

import { Mail, Pencil, Trash2, User as UserIcon } from 'lucide-react'
import UserStatusBadge from './user-status-badge'
import { getUserDisplayName, type User } from '../types'

interface UsersTableProps {
  users: User[]
  onEditUser?: (id: string) => void
  onDeleteUser?: (user: User) => void
}

function formatRoleLabel(role: string): string {
  const t = role.trim()
  if (!t) return '—'
  return t.charAt(0).toUpperCase() + t.slice(1).toLowerCase()
}

export default function UsersTable({ users, onEditUser, onDeleteUser }: UsersTableProps) {
  return (
    <>
      <div className="min-w-0 max-w-full space-y-3 md:hidden">
        {users.map((user) => (
          <article
            key={user.id}
            className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm ring-1 ring-slate-900/[0.03]"
          >
            <div className="p-5 pb-4">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <h3 className="text-[1.0625rem] font-semibold leading-snug tracking-tight text-slate-900">
                    {getUserDisplayName(user)}
                  </h3>

                  <dl className="mt-4 space-y-3">
                    <div className="flex gap-3">
                      <UserIcon
                        className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                        strokeWidth={2}
                        aria-hidden
                      />
                      <div className="min-w-0">
                        <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.06em] text-slate-400">
                          Nombre de usuario
                        </dt>
                        <dd className="mt-0.5 break-all text-sm font-medium text-slate-700">
                          {user.userName || '—'}
                        </dd>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <Mail
                        className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                        strokeWidth={2}
                        aria-hidden
                      />
                      <div className="min-w-0">
                        <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.06em] text-slate-400">
                          Correo
                        </dt>
                        <dd className="mt-0.5 break-all text-sm text-slate-600">
                          {user.email}
                        </dd>
                      </div>
                    </div>
                  </dl>
                </div>

                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200/90 bg-slate-50 text-slate-700 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
                    aria-label="Editar usuario"
                    onClick={() => onEditUser?.(user.id)}
                  >
                    <Pencil className="h-5 w-5 shrink-0" strokeWidth={2} aria-hidden />
                  </button>
                  <button
                    type="button"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-red-200/80 bg-red-50 text-red-600 transition hover:bg-red-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300"
                    aria-label="Borrar usuario"
                    onClick={() => onDeleteUser?.(user)}
                  >
                    <Trash2 className="h-5 w-5 shrink-0" strokeWidth={2} aria-hidden />
                  </button>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-slate-100/90 bg-slate-50/40 px-5 py-3.5">
              <p className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-0.5 text-sm">
                <span className="shrink-0 text-[0.6875rem] font-semibold uppercase tracking-[0.06em] text-slate-400">
                  Rol
                </span>
                <span className="min-w-0 font-medium text-slate-800">
                  {formatRoleLabel(user.role)}
                </span>
              </p>
              <UserStatusBadge status={user.isActive ? 'active' : 'inactive'} />
            </div>
          </article>
        ))}
      </div>

      <div className="hidden min-w-0 max-w-full md:block">
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-hidden">
            <table className="w-full table-fixed text-left">
              <colgroup>
                <col style={{ width: '19%' }} />
                <col style={{ width: '12%' }} />
                <col style={{ width: '30%' }} />
                <col style={{ width: '11%' }} />
                <col style={{ width: '11%' }} />
                <col style={{ width: '17%' }} />
              </colgroup>
              <thead className="bg-slate-50">
                <tr className="text-sm text-slate-500">
                  <th className="px-3 py-3.5 font-medium md:px-4 md:py-4 lg:px-6">
                    Nombre
                  </th>
                  <th className="px-2 py-3.5 font-medium md:px-3 md:py-4 lg:px-5">
                    <span className="lg:hidden">Usuario</span>
                    <span className="hidden lg:inline">Nombre de usuario</span>
                  </th>
                  <th className="px-3 py-3.5 font-medium md:px-4 md:py-4 lg:px-6">
                    Email
                  </th>
                  <th className="px-2 py-3.5 font-medium md:px-3 md:py-4 lg:px-5">Rol</th>
                  <th className="px-2 py-3.5 font-medium md:px-3 md:py-4 lg:px-5">
                    Estado
                  </th>
                  <th className="px-2 py-3.5 text-center font-medium md:py-4 lg:px-3">
                    Acciones
                  </th>
                </tr>
              </thead>

              <tbody>
                {users.map((user) => {
                  const displayName = getUserDisplayName(user)
                  return (
                    <tr
                      key={user.id}
                      className="border-t border-slate-100 text-sm text-slate-700"
                    >
                      <td className="px-3 py-3.5 font-medium text-slate-900 md:px-4 md:py-4 lg:px-6">
                        <span className="block truncate" title={displayName}>
                          {displayName}
                        </span>
                      </td>
                      <td className="px-2 py-3.5 md:px-3 md:py-4 lg:px-5">
                        <span className="block truncate" title={user.userName}>
                          {user.userName}
                        </span>
                      </td>
                      <td className="px-3 py-3.5 md:px-4 md:py-4 lg:px-6">
                        <span className="block truncate" title={user.email}>
                          {user.email}
                        </span>
                      </td>
                      <td className="px-2 py-3.5 md:px-3 md:py-4 lg:px-5">
                        <span
                          className="block truncate"
                          title={formatRoleLabel(user.role)}
                        >
                          {formatRoleLabel(user.role)}
                        </span>
                      </td>
                      <td className="px-2 py-3.5 md:px-3 md:py-4 lg:px-5">
                        <UserStatusBadge status={user.isActive ? 'active' : 'inactive'} />
                      </td>
                      <td className="px-2 py-3.5 text-center md:py-4 lg:px-3">
                        <div className="flex flex-nowrap items-center justify-center gap-1.5">
                          <button
                            type="button"
                            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200/90 bg-slate-50 text-slate-700 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
                            aria-label="Editar usuario"
                            onClick={() => onEditUser?.(user.id)}
                          >
                            <Pencil
                              className="h-4 w-4 shrink-0"
                              strokeWidth={2}
                              aria-hidden
                            />
                          </button>
                          <button
                            type="button"
                            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-red-200/80 bg-red-50 text-red-600 transition hover:bg-red-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300"
                            aria-label="Borrar usuario"
                            onClick={() => onDeleteUser?.(user)}
                          >
                            <Trash2
                              className="h-4 w-4 shrink-0"
                              strokeWidth={2}
                              aria-hidden
                            />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  )
}
