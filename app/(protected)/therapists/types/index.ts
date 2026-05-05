export interface ApiResponse<T> {
  success: boolean
  data: T | null
  message: string | null
  errors: string[] | null
}

export interface RandomUserResult {
  gender: string
  name: { title: string; first: string; last: string }
  location: { city: string; state: string; country: string }
  email: string
  login: { uuid: string }
  phone: string
  picture: { large: string; medium: string; thumbnail: string }
}

export interface RandomUserResponse {
  results: RandomUserResult[]
  info: { seed: string; results: number; page: number; version: string }
}

export type TherapistModality = 'Presencial' | 'Online' | 'Híbrido'

export interface Therapist {
  id: string
  fullName: string
  email: string
  phone: string
  photoUrl: string
  city: string
  latitude: number
  longitude: number
  specialty: string
  modality: TherapistModality
  sessionPrice: number
  currency: 'EUR'
  availability: string[]
  acceptsNewPatients: boolean
}

export interface TherapistsDirectoryPayload {
  therapists: Therapist[]
  pagination: {
    currentPage: number
    pageSize: number
    totalItems: number
    totalPages: number
    hasPrevious: boolean
    hasNext: boolean
  }
}

export interface TherapistsApiResponse {
  therapists: Therapist[]
  pagination: {
    page: number
    pageSize: number
    totalItems: number
    totalPages: number
  }
}

export interface TherapistQueryParams {
  city?: string
  modality?: TherapistModality
  page?: number
  pageSize?: number
}

export type TherapistView = 'directory' | 'map'

export interface ClientSideFilters {
  query: string
  favsOnly: boolean
}

export type GeolocationErrorKind =
  | 'unsupported'
  | 'permission_denied'
  | 'position_unavailable'
  | 'timeout'
  | 'no_match'

export interface GeolocationError {
  kind: GeolocationErrorKind
  message: string
}
