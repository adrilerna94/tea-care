'use client'

type CategoriesFiltersProps = {
  search: string
  onSearchChange: (value: string) => void
}

export default function CategoriesFilters({
  search,
  onSearchChange,
}: CategoriesFiltersProps) {
  return (
    <div className="mb-6 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <input
        type="text"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Buscar categorías..."
        className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm text-slate-700 outline-none transition focus:border-slate-500"
      />
    </div>
  )
}
