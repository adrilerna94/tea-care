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
    <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-3">
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Buscar usuarios..."
          className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-400 md:h-11 md:rounded-md"
        />

        <div className="grid grid-cols-2 gap-3">
          <div className="relative min-w-0">
            <select
              value={role}
              onChange={(e) =>
                onRoleChange(
                  e.target.value as 'all' | 'admin' | 'therapist' | 'caregiver',
                )
              }
              className="h-12 w-full appearance-none rounded-xl border border-slate-200 bg-white px-4 pr-10 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-400 md:h-11 md:rounded-md"
            >
              <option value="all">Todos los roles</option>
              <option value="admin">Admin</option>
              <option value="therapist">Terapeuta</option>
              <option value="caregiver">Cuidador</option>
            </select>

            <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-slate-500">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="h-5 w-5"
              >
                <path
                  fillRule="evenodd"
                  d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                  clipRule="evenodd"
                />
              </svg>
            </span>
          </div>

          <div className="relative min-w-0">
            <select
              value={status}
              onChange={(e) =>
                onStatusChange(
                  e.target.value as 'all' | 'active' | 'inactive' | 'pending',
                )
              }
              className="h-12 w-full appearance-none rounded-xl border border-slate-200 bg-white px-4 pr-10 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-400 md:h-11 md:rounded-md"
            >
              <option value="all">Todos los estados</option>
              <option value="active">Activo</option>
              <option value="inactive">Inactivo</option>
              <option value="pending">Pendiente</option>
            </select>

            <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-slate-500">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="h-5 w-5"
              >
                <path
                  fillRule="evenodd"
                  d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                  clipRule="evenodd"
                />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
