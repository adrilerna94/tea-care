'use client'

import { SearchBar } from '@/components/ui/search-bar'

type RolesFiltersProps = {
  search: string
  onSearchChange: (value: string) => void
}

export default function RolesFilters({ search, onSearchChange }: RolesFiltersProps) {
  return (
    <div className="mb-6 min-w-0 max-w-full rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <SearchBar
        searchQuery={search}
        onSearchChange={onSearchChange}
        placeholder="Buscar roles..."
      />
    </div>
  )
}
