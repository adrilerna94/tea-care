import 'server-only'

import type {
  RandomUserResponse,
  Therapist,
  TherapistQueryParams,
  TherapistsApiResponse,
} from '../types'
import {
  DEFAULT_PAGE_SIZE,
  MAP_PAGE_SIZE,
  RANDOMUSER_URL,
  THERAPISTS_REVALIDATE_SECONDS,
} from './constants'
import { mapToTherapist } from './mapper'

let cachedTherapists: Therapist[] | null = null

export async function getAllTherapists(): Promise<Therapist[]> {
  if (cachedTherapists !== null) return cachedTherapists

  const res = await fetch(RANDOMUSER_URL, {
    next: { revalidate: THERAPISTS_REVALIDATE_SECONDS },
  })

  if (!res.ok) {
    throw new Error(`RandomUser API error: ${res.status}`)
  }

  const data = (await res.json()) as RandomUserResponse
  cachedTherapists = data.results.map((user, index) => mapToTherapist(user, index))
  return cachedTherapists
}

export async function getFilteredTherapists(
  params: TherapistQueryParams,
): Promise<TherapistsApiResponse> {
  let list = await getAllTherapists()

  if (params.city) list = list.filter((t) => t.city === params.city)
  if (params.modality) list = list.filter((t) => t.modality === params.modality)

  const page = Math.max(1, params.page ?? 1)
  const pageSize = Math.min(
    MAP_PAGE_SIZE,
    Math.max(1, params.pageSize ?? DEFAULT_PAGE_SIZE),
  )

  const totalItems = list.length
  const totalPages = Math.ceil(totalItems / pageSize) || 1
  const therapists = list.slice((page - 1) * pageSize, page * pageSize)

  return {
    therapists,
    pagination: { page, pageSize, totalItems, totalPages },
  }
}
