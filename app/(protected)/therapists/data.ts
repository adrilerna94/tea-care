import 'server-only'

import { THERAPISTS_REVALIDATE_SECONDS } from './_lib/constants'
import type { TherapistQueryParams, TherapistsApiResponse } from './types'

export async function getTherapists(
  params: TherapistQueryParams = {},
): Promise<TherapistsApiResponse> {
  const baseUrl = process.env.NEXT_PUBLIC_DIRECTORY_URL
  if (!baseUrl) {
    throw new Error('NEXT_PUBLIC_DIRECTORY_URL no está configurada')
  }

  const searchParams = new URLSearchParams({
    page: String(params.page ?? 1),
    pageSize: String(params.pageSize ?? 20),
    ...(params.city && { city: params.city }),
    ...(params.modality && { modality: params.modality }),
  })

  const res = await fetch(`${baseUrl}?${searchParams.toString()}`, {
    next: { revalidate: THERAPISTS_REVALIDATE_SECONDS },
  })

  if (!res.ok) {
    const fallback = 'Error al obtener el directorio de terapeutas'
    const data = (await res.json().catch(() => ({ message: undefined }))) as {
      message?: string
    }
    throw new Error(data.message ?? fallback)
  }

  return (await res.json()) as TherapistsApiResponse
}
