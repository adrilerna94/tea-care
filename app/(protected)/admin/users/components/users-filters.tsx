interface UsersFiltersProps {
  search: string
  role: 'all' | 'admin' | 'therapist' | 'caregiver'
  status: 'all' | 'active' | 'inactive' | 'pending'
  onSearchChange: (value: string) => void
  onRoleChange: (value: 'all' | 'admin' | 'therapist' | 'caregiver') => void
  onStatusChange: (value: 'all' | 'active' | 'inactive' | 'pending') => void
}

export default function UsersFilters({
  search,
  role,
  status,
  onSearchChange,
  onRoleChange,
  onStatusChange,
}: UsersFiltersProps) {
  return (
    <div className="mb-6 flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm md:flex-row md:items-center md:justify-between">
      <div className="w-full md:max-w-sm">
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Buscar usuarios..."
          className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-400"
        />
      </div>

      <div className="flex flex-col gap-3 md:flex-row">
        <select
          value={role}
          onChange={(e) =>
            onRoleChange(e.target.value as 'all' | 'admin' | 'therapist' | 'caregiver')
          }
          className="rounded-md border border-slate-200 px-3 py-2 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-400"
        >
          <option value="all">Todos los roles</option>
          <option value="admin">Admin</option>
          <option value="therapist">Terapeuta</option>
          <option value="caregiver">Cuidador</option>
        </select>

        <select
          value={status}
          onChange={(e) =>
            onStatusChange(e.target.value as 'all' | 'active' | 'inactive' | 'pending')
          }
          className="rounded-md border border-slate-200 px-3 py-2 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-400"
        >
          <option value="all">Todos los estados</option>
          <option value="active">Activo</option>
          <option value="inactive">Inactivo</option>
          <option value="pending">Pendiente</option>
        </select>
      </div>
    </div>
  )
}
