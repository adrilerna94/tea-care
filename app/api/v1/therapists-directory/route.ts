import { NextResponse } from 'next/server'
import {
  CITIES,
  DEFAULT_PAGE_SIZE,
  MAP_PAGE_SIZE,
  MODALITIES,
  THERAPISTS_REVALIDATE_SECONDS,
} from '@/app/(protected)/therapists/_lib/constants'
import { getFilteredTherapists } from '@/app/(protected)/therapists/_lib/repository'
import type { TherapistModality } from '@/app/(protected)/therapists/types'

export const revalidate = THERAPISTS_REVALIDATE_SECONDS

const isValidCity = (value: string): boolean =>
  (CITIES as readonly string[]).includes(value)

const isValidModality = (value: string): value is TherapistModality =>
  (MODALITIES as readonly string[]).includes(value)

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)

    const pageRaw = Number(searchParams.get('page') ?? 1)
    const pageSizeRaw = Number(searchParams.get('pageSize') ?? DEFAULT_PAGE_SIZE)
    const page = Number.isFinite(pageRaw) ? Math.max(1, Math.floor(pageRaw)) : 1
    const pageSize = Number.isFinite(pageSizeRaw)
      ? Math.min(MAP_PAGE_SIZE, Math.max(1, Math.floor(pageSizeRaw)))
      : DEFAULT_PAGE_SIZE

    const cityParam = searchParams.get('city')
    const modalityParam = searchParams.get('modality')
    const city = cityParam && isValidCity(cityParam) ? cityParam : undefined
    const modality =
      modalityParam && isValidModality(modalityParam) ? modalityParam : undefined

    const data = await getFilteredTherapists({ city, modality, page, pageSize })

    return NextResponse.json(data, { status: 200 })
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Error al obtener el directorio'
    return NextResponse.json({ message }, { status: 500 })
  }
}
