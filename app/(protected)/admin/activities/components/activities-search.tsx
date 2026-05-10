'use client'

import { SearchBar } from '@/components/ui/search-bar'

type ActivitiesSearchProps = {
  value: string
  onChange: (value: string) => void
}

export default function ActivitiesSearch({ value, onChange }: ActivitiesSearchProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <SearchBar
        searchQuery={value}
        onSearchChange={onChange}
        placeholder="Buscar actividades..."
      />
    </div>
  )
}
