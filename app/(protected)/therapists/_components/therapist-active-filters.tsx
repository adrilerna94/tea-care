'use client'

import { X } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { useTherapistFilters } from '../hooks/use-therapist-filters'

export function TherapistActiveFilters() {
  const { city, modality, setCity, setModality, reset } = useTherapistFilters()

  if (!city && !modality) return null

  return (
    <div className="flex flex-wrap items-center gap-2">
      {city && (
        <Badge
          variant="secondary"
          className="gap-1.5 bg-slate-100 px-2.5 py-1 text-xs text-slate-700"
        >
          Ciudad: {city}
          <button
            type="button"
            onClick={() => setCity(undefined)}
            aria-label={`Quitar filtro de ciudad ${city}`}
            className="rounded-full p-0.5 hover:bg-slate-200"
          >
            <X className="size-3" aria-hidden />
          </button>
        </Badge>
      )}
      {modality && (
        <Badge
          variant="secondary"
          className="gap-1.5 bg-slate-100 px-2.5 py-1 text-xs text-slate-700"
        >
          Modalidad: {modality}
          <button
            type="button"
            onClick={() => setModality(undefined)}
            aria-label={`Quitar filtro de modalidad ${modality}`}
            className="rounded-full p-0.5 hover:bg-slate-200"
          >
            <X className="size-3" aria-hidden />
          </button>
        </Badge>
      )}
      {(city || modality) && (
        <button
          type="button"
          onClick={reset}
          className="text-xs font-medium text-slate-500 underline-offset-2 hover:text-slate-700 hover:underline"
        >
          Limpiar todos
        </button>
      )}
    </div>
  )
}

export default TherapistActiveFilters
