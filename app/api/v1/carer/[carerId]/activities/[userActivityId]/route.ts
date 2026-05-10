import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'
import { err, ok } from '@/lib/api-helpers'
import { getCarerActivitiesView } from '../data'
import { userActivities } from '@/app/api/v1/user-activities/data'

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ carerId: string; userActivityId: string }> },
) {
  const { carerId, userActivityId } = await params
  const row = getCarerActivitiesView().find(
    (r) => r.carerId === carerId && r.userActivityId === userActivityId,
  )
  if (!row) {
    return err('Activity not found', 404)
  }
  return ok(row)
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ carerId: string; userActivityId: string }> },
) {
  const { carerId, userActivityId } = await params

  const ua = userActivities.find(
    (x) => x.userActivityId === userActivityId && x.userId === carerId && !x.isDeleted,
  )
  if (!ua) {
    return err('UserActivity not found', 404)
  }
  ua.isDeleted = true
  return new NextResponse(null, { status: 204 })
}
