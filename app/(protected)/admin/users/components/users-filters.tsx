export default function UsersFilters() {
  return (
    <div className="mb-6 flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm md:flex-row md:items-center md:justify-between">
      <div className="w-full md:max-w-sm">
        <input
          type="text"
          placeholder="Buscar usuarios..."
          className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-400"
        />
      </div>

      <div className="flex flex-col gap-3 md:flex-row">
        <select className="rounded-md border border-slate-200 px-3 py-2 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-400">
          <option>Todos los roles</option>
          <option>Admin</option>
          <option>Terapeuta</option>
          <option>Cuidador</option>
        </select>

        <select className="rounded-md border border-slate-200 px-3 py-2 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-400">
          <option>Todos los estados</option>
          <option>Active</option>
          <option>Inactive</option>
          <option>Pending</option>
        </select>
      </div>
    </div>
  )
}
