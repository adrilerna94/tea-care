import type { Activity } from './types'

export const mockActivities = [
  {
    id: 1,
    title: 'Lavarse las manos',
    category: 'Higiene personal',
    createdBy: 'admin',
    imageUrl: '/pictures/higiene personal.webp',
    objective: 'Fomentar la higiene personal',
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

export const mockCategoryOptions = [
  {
    label: 'Higiene personal',
    value: 'Higiene personal',
    imageUrl: '/pictures/higiene personal.webp',
  },
  {
    label: 'Calle',
    value: 'Calle',
    imageUrl: '/pictures/calle.webp',
  },
  {
    label: 'Comunicación',
    value: 'Comunicación',
    imageUrl: '/pictures/comunicacion.webp',
  },
  {
    label: 'Vestirse',
    value: 'Vestirse',
    imageUrl: '/pictures/vestir.webp',
  },
]
