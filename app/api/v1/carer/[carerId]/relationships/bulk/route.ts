import type { NextRequest } from 'next/server'
import type { Relationship, UserActivity } from '@/types/api'
import { err, ok } from '@/lib/api-helpers'
import { relationships } from '../data'
import { userActivities } from '@/app/api/v1/user-activities/data'

type BulkRelationshipBody = {
  childIds?: unknown
  activityAssignments?: {
    childId: string
    activityIds: string[]
  }[]
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ carerId: string }> },
) {
  const { carerId } = await params

  let body: BulkRelationshipBody
  try {
    body = (await request.json()) as BulkRelationshipBody
  } catch {
    return err('Invalid JSON body', 400)
  }

  if (!Array.isArray(body.childIds)) {
    return err('childIds must be an array', 400)
  }

  const created: Relationship[] = body.childIds
    .filter((id): id is string => typeof id === 'string' && id.trim().length > 0)
    .map((childId) => {
      const rel: Relationship = {
        relationshipId: crypto.randomUUID(),
        carerId,
        childId: childId.trim(),
        createdAt: new Date().toISOString(),
      }
      relationships.push(rel)
      return rel
    })

  const createdActivities: UserActivity[] = []

  if (Array.isArray(body.activityAssignments)) {
    for (const assignment of body.activityAssignments) {
      if (typeof assignment.childId !== 'string') continue
      if (!Array.isArray(assignment.activityIds)) continue

      for (const activityId of assignment.activityIds) {
        if (typeof activityId !== 'string') continue

        const exists = userActivities.find(
          (ua) =>
            ua.userId === carerId &&
            ua.activityId === activityId &&
            ua.childId === assignment.childId &&
            !ua.isDeleted,
        )
        if (exists) continue

        const ua: UserActivity = {
          userActivityId: crypto.randomUUID(),
          userId: carerId,
          activityId,
          childId: assignment.childId,
          createdAt: new Date().toISOString(),
          isDeleted: false,
        }
        userActivities.push(ua)
        createdActivities.push(ua)
      }
    }
  }

  return ok({ relationships: created, userActivities: createdActivities }, 201)
}
