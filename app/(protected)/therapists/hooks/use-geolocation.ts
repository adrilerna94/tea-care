'use client'

import { useCallback, useState } from 'react'
import type { GeolocationError, GeolocationErrorKind } from '../types'

const GEO_OPTIONS: PositionOptions = {
  enableHighAccuracy: false,
  timeout: 8000,
  maximumAge: 5 * 60 * 1000,
}

const ERROR_MESSAGES: Record<GeolocationErrorKind, string> = {
  unsupported:
    'Tu navegador no soporta geolocalización. Selecciona una ciudad manualmente.',
  permission_denied:
    'Activa los permisos de ubicación en tu navegador para usar esta función.',
  position_unavailable: 'No se pudo obtener tu ubicación. Comprueba tu conexión o GPS.',
  timeout: 'El navegador tardó demasiado en obtener la ubicación. Inténtalo de nuevo.',
  no_match: 'No hemos encontrado terapeutas cerca de tu ubicación.',
}

function mapBrowserError(err: GeolocationPositionError): GeolocationErrorKind {
  switch (err.code) {
    case err.PERMISSION_DENIED:
      return 'permission_denied'
    case err.POSITION_UNAVAILABLE:
      return 'position_unavailable'
    case err.TIMEOUT:
      return 'timeout'
    default:
      return 'position_unavailable'
  }
}

export function useGeolocation() {
  const [isLocating, setIsLocating] = useState(false)

  const requestPosition = useCallback((): Promise<{ lat: number; lng: number }> => {
    return new Promise((resolve, reject) => {
      if (typeof window === 'undefined' || !('geolocation' in navigator)) {
        const error: GeolocationError = {
          kind: 'unsupported',
          message: ERROR_MESSAGES.unsupported,
        }
        reject(error)
        return
      }

      setIsLocating(true)
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setIsLocating(false)
          resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude })
        },
        (err) => {
          setIsLocating(false)
          const kind = mapBrowserError(err)
          const error: GeolocationError = { kind, message: ERROR_MESSAGES[kind] }
          reject(error)
        },
        GEO_OPTIONS,
      )
    })
  }, [])

  return { requestPosition, isLocating }
}
