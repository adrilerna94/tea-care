import type { NextRequest } from 'next/server'
import { err, ok } from '@/lib/api-helpers'
import { carerActivitiesView } from '../data'

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ carerId: string; userActivityId: string }> },
) {
  const { carerId, userActivityId } = await params
  const row = carerActivitiesView.find(
    (r) => r.carerId === carerId && r.userActivityId === userActivityId,
  )
  if (!row) {
    return err('Activity not found', 404)
  }
  return ok(row)
}
