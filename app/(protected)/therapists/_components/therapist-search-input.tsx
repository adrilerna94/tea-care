'use client'

import { useEffect, useRef, useState } from 'react'
import { Search } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { useRecentSearches } from '../hooks/use-recent-searches'
import { useTherapistFiltersContext } from './therapist-filters-provider'
import { TherapistRecentSearches } from './therapist-recent-searches'

export function TherapistSearchInput() {
  const { query, setQuery } = useTherapistFiltersContext()
  const { recents, save, clear } = useRecentSearches()
  const [focused, setFocused] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!focused) return
    const onClick = (e: MouseEvent) => {
      if (
        containerRef.current &&
        e.target instanceof Node &&
        !containerRef.current.contains(e.target)
      ) {
        setFocused(false)
      }
    }
    window.addEventListener('mousedown', onClick)
    return () => window.removeEventListener('mousedown', onClick)
  }, [focused])

  const handlePick = (q: string) => {
    setQuery(q)
    save(q)
    setFocused(false)
  }

  const handleBlurSave = () => {
    if (query.trim()) save(query)
  }

  const showRecents = focused && query.trim() === '' && recents.length > 0

  return (
    <div ref={containerRef} className="relative flex min-w-[200px] flex-1 flex-col gap-1">
      <div className="relative">
        <Search
          className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400"
          aria-hidden
        />
        <Input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={handleBlurSave}
          placeholder="Buscar terapeutas, especialidad o ciudad…"
          className="pl-10"
          aria-label="Buscar terapeutas"
        />
        {showRecents && (
          <TherapistRecentSearches
            recents={recents}
            onPick={handlePick}
            onClear={clear}
          />
        )}
      </div>
      <p className="text-xs text-slate-400">Buscando en esta página</p>
    </div>
  )
}

export default TherapistSearchInput
