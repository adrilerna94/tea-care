export const activityCategories = [
  'Comunicación',
  'Autonomía',
  'Regulación emocional',
  'Habilidades sociales',
  'Motricidad',
  'Sensorial',
  'Rutinas',
] as const

export type ActivityCategory = (typeof activityCategories)[number]

export type ActivityDifficulty = 'Baja' | 'Media' | 'Alta'

export type Activity = {
  id: string
  title: string
  category: ActivityCategory
  objective: string
  fullDescription: string
  steps: string
  materials: string
  estimatedMinutes: number
  difficulty: ActivityDifficulty
  ageRange: string
  createdAt: string
  updatedAt: string
  createdBy: string
  isFavorite: boolean
  favoritesCount: number
  assignedCount: number
  completedCount: number
  totalLogs: number
  averageAdherence: number
}

export type ActivityFormValues = {
  title: string
  category: ActivityCategory
  objective: string
  fullDescription: string
  steps: string
  materials: string
  estimatedMinutes: number
  difficulty: ActivityDifficulty
  ageRange: string
}

export type ActivityFilters = {
  search: string
  category: ActivityCategory | 'all'
  difficulty: ActivityDifficulty | 'all'
  favoritesOnly: boolean
}

export type ActivityActionResult = {
  success: boolean
  error?: string
}

export type ActivityStats = {
  totalActivities: number
  favoriteActivities: number
  assignedCount: number
  completionRate: number
  totalLogs: number
  averageAdherence: number
}
