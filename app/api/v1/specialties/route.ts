import type { NextRequest } from 'next/server'
import { okList, paginate } from '@/lib/api-helpers'
import { specialties } from './data'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  return okList(
    paginate(specialties, searchParams.get('page'), searchParams.get('limit')),
  )
}
