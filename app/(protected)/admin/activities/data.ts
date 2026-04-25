import type { Activity } from './types'

export const mockActivities: Activity[] = [
  {
    id: 1,
    title: 'Lavarse las manos',
    category: 'Higiene personal',
    createdBy: 'admin',
    favoritesCount: 8,
    imageUrl: '/pictures/higiene personal.webp',
  },
  {
    id: 2,
    title: 'Cruzar la calle',
    category: 'Calle',
    createdBy: 'therapist1',
    favoritesCount: 3,
    imageUrl: '/pictures/calle.webp',
  },
  {
    id: 3,
    title: 'Pedir ayuda',
    category: 'Comunicación',
    createdBy: 'admin',
    favoritesCount: 12,
    imageUrl: '/pictures/comunicacion.webp',
  },
  {
    id: 4,
    title: 'Vestirse solo',
    category: 'Vestirse',
    createdBy: 'therapist2',
    favoritesCount: 5,
    imageUrl: '/pictures/vestir.webp',
  },
]
