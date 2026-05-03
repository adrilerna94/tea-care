import type { TherapistModality } from '../types'

export const THERAPISTS_REVALIDATE_SECONDS = 86400

export const CITIES = [
  'Madrid',
  'Barcelona',
  'Valencia',
  'Sevilla',
  'Zaragoza',
  'Málaga',
  'Murcia',
  'Palma',
  'Las Palmas',
  'Bilbao',
  'Alicante',
  'Córdoba',
  'Valladolid',
  'Vigo',
  'Gijón',
  "L'Hospitalet de Llobregat",
  'Vitoria',
  'A Coruña',
  'Granada',
  'Pamplona',
] as const

export const SPECIALTIES = [
  'Psicólogo/a especializado/a en TEA',
  'Terapeuta Ocupacional',
  'Psiquiatra infantojuvenil',
  'Psicopedagogo/a',
  'Logopeda especializado/a en TEA',
] as const

export const MODALITIES: readonly TherapistModality[] = [
  'Presencial',
  'Online',
  'Híbrido',
] as const

export const DAYS = [
  'Lunes',
  'Martes',
  'Miércoles',
  'Jueves',
  'Viernes',
  'Sábado',
] as const

export const CITY_COORDINATES: Record<string, { lat: number; lng: number }> = {
  Madrid: { lat: 40.4168, lng: -3.7038 },
  Barcelona: { lat: 41.3851, lng: 2.1734 },
  Valencia: { lat: 39.4699, lng: -0.3763 },
  Sevilla: { lat: 37.3891, lng: -5.9845 },
  Zaragoza: { lat: 41.6488, lng: -0.8891 },
  Málaga: { lat: 36.7213, lng: -4.4214 },
  Murcia: { lat: 37.9922, lng: -1.1307 },
  Palma: { lat: 39.5696, lng: 2.6502 },
  'Las Palmas': { lat: 28.1235, lng: -15.4366 },
  Bilbao: { lat: 43.263, lng: -2.935 },
  Alicante: { lat: 38.3452, lng: -0.4815 },
  Córdoba: { lat: 37.8882, lng: -4.7794 },
  Valladolid: { lat: 41.6523, lng: -4.7245 },
  Vigo: { lat: 42.2406, lng: -8.7207 },
  Gijón: { lat: 43.5453, lng: -5.6635 },
  "L'Hospitalet de Llobregat": { lat: 41.3598, lng: 2.1078 },
  Vitoria: { lat: 42.8467, lng: -2.6716 },
  'A Coruña': { lat: 43.3623, lng: -8.4115 },
  Granada: { lat: 37.1773, lng: -3.5986 },
  Pamplona: { lat: 42.8125, lng: -1.6458 },
}

export const RANDOMUSER_URL =
  'https://randomuser.me/api/?results=160&nat=es&seed=tfg2026&inc=gender,name,email,phone,picture,location,login'

export const FAVORITES_COOKIE_KEY = 'teacare_favs'
export const FAVORITES_COOKIE_MAX_AGE = 60 * 60 * 24 * 365
export const RECENT_SEARCHES_STORAGE_KEY = 'teacare_dir_recent'
export const MAX_RECENT_SEARCHES = 5

export const DEFAULT_PAGE_SIZE = 20
export const MAP_PAGE_SIZE = 160

export const MAP_INITIAL_CENTER: [number, number] = [40.4168, -3.7038]
export const MAP_INITIAL_ZOOM = 6
