import type { RoleStatus } from '../types'

interface RolesStatusBadgeProps {
  status: RoleStatus
}

const statusStyles: Record<RoleStatus, string> = {
  active: 'bg-green-100 text-green-700',
  inactive: 'bg-slate-100 text-slate-600',
}

const statusLabel: Record<RoleStatus, string> = {
  active: 'Activo',
  inactive: 'Inactivo',
}

export default function RolesStatusBadge({ status }: RolesStatusBadgeProps) {
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[status]}`}
    >
      {statusLabel[status]}
    </span>
  )
}
