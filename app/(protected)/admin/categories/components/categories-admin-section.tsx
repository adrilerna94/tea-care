'use client'

import { useDeferredValue, useMemo, useState } from 'react'
import type { Category } from '../types'
import CategoriesHeader from './categories-header'
import CategoriesFilters from './categories-filters'
import CategoriesTable from './categories-table'

type CategoriesAdminSectionProps = {
  initialCategories: Category[]
}

export default function CategoriesAdminSection({
  initialCategories,
}: CategoriesAdminSectionProps) {
  const [categories] = useState<Category[]>(initialCategories)
  const [search, setSearch] = useState('')
  const deferredSearch = useDeferredValue(search)

  const filteredCategories = useMemo(() => {
    const q = deferredSearch.trim().toLowerCase()
    if (!q) return categories

    return categories.filter((category) => category.name.toLowerCase().includes(q))
  }, [categories, deferredSearch])

  return (
    <div className="min-w-0 max-w-full">
      <CategoriesHeader />
      <CategoriesFilters search={search} onSearchChange={setSearch} />
      <CategoriesTable categories={filteredCategories} />
    </div>
  )
}
