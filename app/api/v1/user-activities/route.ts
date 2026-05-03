import type { NextRequest } from 'next/server'
import type { UserActivity } from '@/types/api'
import { err, ok } from '@/lib/api-helpers'
import { userActivities, validActivityIds, validCarerIds } from './data'

type CreateUserActivityBody = {
  userId?: unknown
  activityId?: unknown
  childId?: unknown
}

export async function POST(request: NextRequest) {
  let body: CreateUserActivityBody
  try {
    body = (await request.json()) as CreateUserActivityBody
  } catch {
    return err('Invalid JSON body', 400)
  }

  const userId = typeof body.userId === 'string' ? body.userId.trim() : ''
  const activityId = typeof body.activityId === 'string' ? body.activityId.trim() : ''
  if (!userId || !activityId) {
    return err('userId and activityId are required', 400)
  }

  if (!validCarerIds.includes(userId)) {
    return err('userId does not exist or is deleted', 400)
  }

  if (!validActivityIds.includes(activityId)) {
    return err('activityId does not exist or is deleted', 400)
  }

  const duplicate = userActivities.find(
    (ua) => ua.userId === userId && ua.activityId === activityId && !ua.isDeleted,
  )
  if (duplicate) {
    return err('Activity is already assigned to this carer', 409)
  }

  const childId =
    typeof body.childId === 'string' && body.childId.trim().length > 0
      ? body.childId.trim()
      : null

  const created: UserActivity = {
    userActivityId: crypto.randomUUID(),
    userId,
    activityId,
    childId,
    createdAt: new Date().toISOString(),
    isDeleted: false,
  }
  userActivities.push(created)
  return ok(created, 201)
}
