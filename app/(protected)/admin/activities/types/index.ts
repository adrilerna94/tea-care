export interface ActivityStep {
  step: number
  description: string
}

export interface CreateActivityRequest {
  categoryId: number
  title: string
  objective?: string | null
  fullDescription?: string | null
  steps?: ActivityStep[] | null
  materials?: string | null
  estimatedMinutes?: number | null
}

export interface UpdateActivityRequest {
  categoryId?: number | null
  title?: string | null
  objective?: string | null
  fullDescription?: string | null
  steps?: ActivityStep[] | null
  materials?: string | null
  estimatedMinutes?: number | null
}

export interface ActivityResponse {
  id: string
  categoryId: number
  title: string
  objective: string | null
  fullDescription: string | null
  steps: ActivityStep[] | null
  materials: string | null
  estimatedMinutes: number | null
}

export interface ActivityAdminView {
  activityId: string
  title: string
  description: string | null
  estimatedMinutes: number | null
  createdAt: string
  lastUpdateAt: string | null
  categoryId: number
  categoryName: string | null
  createdBy: string | null
  createdByName: string | null
}
