'use client'

import { memo } from 'react'
import { SearchBar } from '@/components/ui/search-bar'

export interface CarerSearchBarProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

function CarerSearchBarBase({ value, onChange, placeholder }: CarerSearchBarProps) {
  return (
    <SearchBar
      searchQuery={value}
      onSearchChange={onChange}
      placeholder={placeholder ?? 'Buscar por actividad o terapeuta…'}
    />
  )
}

export const CarerSearchBar = memo(CarerSearchBarBase)
