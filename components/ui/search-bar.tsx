'use client'

import type { LucideIcon } from 'lucide-react'
import { Search } from 'lucide-react'
import { cn } from '@/components/ui/button'
import { formFieldControlClass } from '@/components/ui/form-field-classes'

export type SearchBarProps = {
  searchQuery: string
  onSearchChange: (value: string) => void
  placeholder?: string
  icon?: LucideIcon
  className?: string
}

export function SearchBar({
  searchQuery,
  onSearchChange,
  placeholder,
  icon,
  className,
}: SearchBarProps) {
  const IconComponent = icon ?? Search

  return (
    <div className="relative">
      <IconComponent
        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
        aria-hidden
      />
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder={placeholder}
        className={cn(formFieldControlClass, 'pl-10', className)}
      />
    </div>
  )
}

export default SearchBar
