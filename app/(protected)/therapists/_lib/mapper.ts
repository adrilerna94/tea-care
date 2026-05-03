import type { RandomUserResult, Therapist } from '../types'
import { CITIES, CITY_COORDINATES, DAYS, MODALITIES, SPECIALTIES } from './constants'

const COMBINING_MARKS = /[̀-ͯ]/g

const normalize = (s: string) =>
  s.normalize('NFD').replace(COMBINING_MARKS, '').toLowerCase().replace(/\s+/g, '')

const jitter = (index: number, offset: number) =>
  (((index * 9301 + offset * 49297) % 233280) / 233280) * 0.04 - 0.02

export function mapToTherapist(user: RandomUserResult, index: number): Therapist {
  const city = CITIES[Math.floor(index / 8) % CITIES.length]
  const coords = CITY_COORDINATES[city]

  return {
    id: user.login.uuid,
    fullName: `${user.name.first} ${user.name.last}`,
    email: `${normalize(user.name.first)}.${normalize(user.name.last)}@terapia-tea.es`,
    phone: user.phone,
    photoUrl: user.picture.large,
    city,
    latitude: coords.lat + jitter(index, 1),
    longitude: coords.lng + jitter(index, 2),
    specialty: SPECIALTIES[index % SPECIALTIES.length],
    modality: MODALITIES[index % MODALITIES.length],
    sessionPrice: 40 + (index % 51),
    currency: 'EUR',
    availability: DAYS.filter((_, i) => (index + i) % 2 === 0),
    acceptsNewPatients: index % 10 > 2,
  }
}
