import type { TherapistCarerView } from '@/types/api'
export type { TherapistCarerView }

export type ActivityStatus = 'completed' | 'with_help' | 'not_completed' | null
export type StatusKey = Exclude<ActivityStatus, null> | 'null'

export interface CarerFilters {
  search: string
  progressStatus: '' | 'completed' | 'in_progress' | 'not_started'
  city: string
}

export interface TherapistCarerStats {
  totalCarers: number
  activeCarers: number
  totalAssignedActivities: number
  avgProgressPercentage: number
}

export interface CarerChild {
  childId: string
  carerId: string
  firstName: string
  lastName: string
  fullName: string
  birthDate: string | null
  notes: string | null
  createdAt: string
}

export interface AvailableCarer {
  carerId: string
  carerFullName: string
  carerEmail: string
  carerCity: string | null
  alreadyAssigned: boolean
}

export interface GetCarerByEmailRequest {
  email: string
}

export interface CarerResponse {
  id: string
  email: string
  userName: string
  role: string
  firstName: string | null
  lastName: string | null
  address: string | null
  postalCode: string | null
  city: string | null
  municipality: string | null
  province: string | null
  phone: string | null
  isActive: boolean
}
