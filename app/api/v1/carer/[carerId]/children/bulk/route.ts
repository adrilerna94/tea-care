import type { NextRequest } from 'next/server'
import type { Child, Relationship, UserActivity, BulkAssignChildrenRequest, BulkAssignChildrenResult } from '@/types/api'
import { err, ok } from '@/lib/api-helpers'
import { children } from '../data'
import { relationships } from '../../relationships/data'
import { userActivities } from '@/app/api/v1/user-activities/data'

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ carerId: string }> },
) {
  const { carerId } = await params

  let body: BulkAssignChildrenRequest
  try {
    body = (await request.json()) as BulkAssignChildrenRequest
  } catch {
    return err('Invalid JSON body', 400)
  }

  const createdChildren: Child[] = []
  const failed: BulkAssignChildrenResult['failed'] = []

  // Create new children
  for (let i = 0; i < body.newChildren.length; i++) {
    const draft = body.newChildren[i]
    const firstName = typeof draft.firstName === 'string' ? draft.firstName.trim() : ''
    const lastName = typeof draft.lastName === 'string' ? draft.lastName.trim() : ''

    if (!firstName || !lastName) {
      failed.push({ childRef: `new-${i}`, reason: 'firstName and lastName are required' })
      continue
    }

    let birthDate: string | null = null
    if (draft.birthDate != null) {
      if (!DATE_PATTERN.test(draft.birthDate)) {
        failed.push({ childRef: `new-${i}`, reason: 'birthDate must be in YYYY-MM-DD format' })
        continue
      }
      birthDate = draft.birthDate
    }

    const notes =
      typeof draft.notes === 'string' && draft.notes.trim().length > 0
        ? draft.notes.trim()
        : null

    const created: Child = {
      childId: crypto.randomUUID(),
      carerId,
      firstName,
      lastName,
      fullName: `${firstName} ${lastName}`,
      birthDate,
      notes,
      createdAt: new Date().toISOString(),
    }
    children.push(created)
    createdChildren.push(created)
  }

  // Build index map: 'new-{i}' → actual childId
  const childIndexMap = new Map<string, string>()
  for (let i = 0; i < createdChildren.length; i++) {
    childIndexMap.set(`new-${i}`, createdChildren[i].childId)
  }

  // Assign all children (new + existing) to carer via relationships
  const allChildIds = [
    ...createdChildren.map((c) => c.childId),
    ...body.existingChildIds,
  ]

  const assignedRelationships: Relationship[] = allChildIds.map((childId) => {
    const rel: Relationship = {
      relationshipId: crypto.randomUUID(),
      carerId,
      childId,
      createdAt: new Date().toISOString(),
    }
    relationships.push(rel)
    return rel
  })

  // Create UserActivity records from activityAssignments
  const assignedActivities: UserActivity[] = []
  for (const assignment of body.activityAssignments) {
    const resolvedChildId = childIndexMap.get(assignment.childId) ?? assignment.childId

    for (const activityId of assignment.activityIds) {
      const ua: UserActivity = {
        userActivityId: crypto.randomUUID(),
        userId: carerId,
        activityId,
        childId: resolvedChildId,
        createdAt: new Date().toISOString(),
        isDeleted: false,
      }
      userActivities.push(ua)
      assignedActivities.push(ua)
    }
  }

  const result: BulkAssignChildrenResult = {
    createdChildren,
    assignedRelationships,
    assignedActivities,
    failed,
  }

  return ok(result, 201)
}
