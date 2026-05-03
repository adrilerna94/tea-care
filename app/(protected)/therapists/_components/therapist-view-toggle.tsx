'use client'

import { LayoutGrid, Map } from 'lucide-react'
import { cn } from '@/components/ui/button'
import { useTherapistFilters } from '../hooks/use-therapist-filters'
import type { TherapistView } from '../types'

const baseBtn =
  'inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium transition'

const activeBtn = 'bg-slate-900 text-white'
const inactiveBtn = 'bg-white text-slate-700 hover:bg-slate-50'

export function TherapistViewToggle() {
  const { view, setView, isPending } = useTherapistFilters()

  const handle = (next: TherapistView) => {
    if (next !== view) setView(next)
  }

  return (
    <div
      role="tablist"
      aria-label="Vista del directorio"
      className={cn(
        'inline-flex overflow-hidden rounded-xl border border-slate-200',
        isPending && 'opacity-80',
      )}
    >
      <button
        type="button"
        role="tab"
        aria-selected={view === 'directory'}
        onClick={() => handle('directory')}
        className={cn(baseBtn, view === 'directory' ? activeBtn : inactiveBtn)}
      >
        <LayoutGrid className="size-4" aria-hidden />
        Directorio
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={view === 'map'}
        onClick={() => handle('map')}
        className={cn(baseBtn, view === 'map' ? activeBtn : inactiveBtn)}
      >
        <Map className="size-4" aria-hidden />
        Mapa
      </button>
    </div>
  )
}

export default TherapistViewToggle
