'use client'

import { Locate, LoaderCircle } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'
import { useTherapistFilters } from '../hooks/use-therapist-filters'
import { useGeolocation } from '../hooks/use-geolocation'
import { findNearestCity } from '../_lib/geolocation'
import type { GeolocationError } from '../types'

export function TherapistLocateButton() {
  const { setCity } = useTherapistFilters()
  const { requestPosition, isLocating } = useGeolocation()
  const { toast } = useToast()

  const handleClick = async () => {
    try {
      const position = await requestPosition()
      const { city, distanceKm } = findNearestCity(position)
      setCity(city)
      toast({
        title: `📍 ${city}`,
        description: `Ciudad más cercana a tu ubicación · ${distanceKm} km`,
        variant: 'success',
      })
    } catch (err) {
      const geoError = err as GeolocationError
      toast({
        title: 'No se pudo obtener tu ubicación',
        description: geoError.message,
        variant: 'error',
      })
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={isLocating}
      aria-label="Filtrar por mi ubicación"
      title="Filtrar por mi ubicación"
      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-800 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 disabled:pointer-events-none disabled:opacity-50"
    >
      {isLocating ? (
        <LoaderCircle className="size-4 animate-spin" aria-hidden />
      ) : (
        <Locate className="size-4" aria-hidden />
      )}
    </button>
  )
}
