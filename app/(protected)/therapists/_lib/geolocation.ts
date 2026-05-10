import { CITIES, CITY_COORDINATES } from './constants'

export function haversineKm(
  a: { lat: number; lng: number },
  b: { lat: number; lng: number },
): number {
  const R = 6371
  const toRad = (deg: number) => (deg * Math.PI) / 180
  const dLat = toRad(b.lat - a.lat)
  const dLng = toRad(b.lng - a.lng)
  const lat1 = toRad(a.lat)
  const lat2 = toRad(b.lat)
  const h =
    Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2
  return 2 * R * Math.asin(Math.sqrt(h))
}

export function findNearestCity(point: { lat: number; lng: number }): {
  city: string
  distanceKm: number
} {
  let nearest: (typeof CITIES)[number] = CITIES[0]
  let minDistance = Number.POSITIVE_INFINITY

  for (const city of CITIES) {
    const coords = CITY_COORDINATES[city]
    if (!coords) continue
    const d = haversineKm(point, coords)
    if (d < minDistance) {
      minDistance = d
      nearest = city
    }
  }

  return { city: nearest, distanceKm: Math.round(minDistance) }
}
