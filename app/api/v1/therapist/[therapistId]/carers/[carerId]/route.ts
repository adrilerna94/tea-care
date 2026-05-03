import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { err } from '@/lib/api-helpers'
import { therapistCarerView } from '../data'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ therapistId: string; carerId: string }> },
) {
  const { therapistId, carerId } = await params
  const { searchParams } = new URL(request.url)
  const childIdParam = searchParams.get('childId')
  const activeChildFilter =
    childIdParam && childIdParam.trim().length > 0 ? childIdParam : null

  const row = therapistCarerView.find(
    (r) => r.therapistId === therapistId && r.carerId === carerId,
  )
  if (!row) {
    return err('Therapist-carer relationship not found', 404)
  }

  return NextResponse.json({ data: row, activeChildFilter })
}
