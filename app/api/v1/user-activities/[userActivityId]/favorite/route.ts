import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import type { UserActivityFavorite } from '@/types/api'
import { err } from '@/lib/api-helpers'
import { carerActivitiesView, userActivities, userActivityFavorites } from '../../data'

type ToggleFavoriteBody = {
  isFavorite?: unknown
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ userActivityId: string }> },
) {
  const { userActivityId } = await params
  const userActivity = userActivities.find((ua) => ua.userActivityId === userActivityId)
  if (!userActivity) {
    return err('User activity not found', 404)
  }

  let body: ToggleFavoriteBody
  try {
    body = (await request.json()) as ToggleFavoriteBody
  } catch {
    return err('Invalid JSON body', 400)
  }

  if (typeof body.isFavorite !== 'boolean') {
    return err('isFavorite must be a boolean', 400)
  }

  const view = carerActivitiesView.find((row) => row.userActivityId === userActivityId)

  if (body.isFavorite) {
    const existing = userActivityFavorites.find(
      (fav) =>
        fav.userId === userActivity.userId && fav.activityId === userActivity.activityId,
    )
    if (existing) {
      existing.isDeleted = false
    } else {
      const created: UserActivityFavorite = {
        userActivityFavoriteId: crypto.randomUUID(),
        userId: userActivity.userId,
        activityId: userActivity.activityId,
        createdAt: new Date().toISOString(),
        isDeleted: false,
      }
      userActivityFavorites.push(created)
    }
    if (view) {
      view.isFavorite = true
    }
  } else {
    const existing = userActivityFavorites.find(
      (fav) =>
        fav.userId === userActivity.userId &&
        fav.activityId === userActivity.activityId &&
        !fav.isDeleted,
    )
    if (existing) {
      existing.isDeleted = true
    }
    if (view) {
      view.isFavorite = false
    }
  }

  return NextResponse.json({
    data: { userActivityId, isFavorite: body.isFavorite },
  })
}
