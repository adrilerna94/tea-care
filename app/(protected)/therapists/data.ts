import 'server-only'

import { apiFetch } from '@/lib/api-fetch'
import { THERAPISTS_REVALIDATE_SECONDS } from './_lib/constants'
import type {
  ApiResponse,
  TherapistQueryParams,
  TherapistsApiResponse,
  TherapistsDirectoryPayload,
} from './types'

export async function getTherapists(
  params: TherapistQueryParams = {},
): Promise<TherapistsApiResponse> {
  const searchParams = new URLSearchParams({
    page: String(params.page ?? 1),
    pageSize: String(Math.min(params.pageSize ?? 20, 160)),
    ...(params.city && { city: params.city }),
    ...(params.modality && { modality: params.modality }),
  })

  const result = await apiFetch<ApiResponse<TherapistsDirectoryPayload>>(
    `/therapistsdirectory?${searchParams.toString()}`,
    { next: { revalidate: THERAPISTS_REVALIDATE_SECONDS } } as RequestInit,
  )

  if (!result.success || !result.data) {
    throw new Error(result.message ?? 'Error al obtener el directorio de terapeutas')
  }

  const { therapists, pagination } = result.data

  return {
    therapists: therapists ?? [],
    pagination: {
      page: pagination.currentPage,
      pageSize: pagination.pageSize,
      totalItems: pagination.totalItems,
      totalPages: pagination.totalPages,
    },
  }
}
