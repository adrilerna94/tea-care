import type { NextRequest } from 'next/server'
import type { CarerActivitiesView } from '@/types/api'
import { err, filterBySearch, okList, paginate } from '@/lib/api-helpers'
import { getCarerActivitiesView } from './data'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ carerId: string }> },
) {
  const { carerId } = await params
  if (!carerId) {
    return err('carerId is required', 400)
  }

  const { searchParams } = new URL(request.url)
  const therapistId = searchParams.get('therapistId')
  const categoryIdParam = searchParams.get('categoryId')
  const status = searchParams.get('status')
  const favorite = searchParams.get('favorite')
  const search = searchParams.get('search')
  const childId = searchParams.get('childId')

  let filtered: CarerActivitiesView[] = getCarerActivitiesView().filter(
    (row) => row.carerId === carerId,
  )

  if (therapistId) {
    filtered = filtered.filter((row) => row.therapistId === therapistId)
  }

  if (categoryIdParam) {
    const categoryId = Number(categoryIdParam)
    if (Number.isFinite(categoryId)) {
      filtered = filtered.filter((row) => row.categoryId === categoryId)
    }
  }

  if (status === 'null') {
    filtered = filtered.filter((row) => row.currentStatus === null)
  } else if (
    status === 'completed' ||
    status === 'with_help' ||
    status === 'not_completed'
  ) {
    filtered = filtered.filter((row) => row.currentStatus === status)
  }

  if (favorite === 'true') {
    filtered = filtered.filter((row) => row.isFavorite === true)
  }

  if (childId) {
    filtered = filtered.filter((row) => row.childId === childId)
  }

  filtered = filterBySearch(filtered, search, ['title', 'objective'])

  return okList(paginate(filtered, searchParams.get('page'), searchParams.get('limit')))
}
