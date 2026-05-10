import type { NextRequest } from 'next/server'
import type {
  Child,
  Relationship,
  BulkAssignChildrenDto,
  BulkAssignChildrenResponseDto,
} from '@/types/api'
import { err, ok } from '@/lib/api-helpers'
import { children } from '../data'
import { relationships } from '../../relationships/data'

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ carerId: string }> },
) {
  const { carerId } = await params

  let body: BulkAssignChildrenDto
  try {
    body = (await request.json()) as BulkAssignChildrenDto
  } catch {
    return err('Invalid JSON body', 400)
  }

  const createdChildren: Child[] = []
  const failed: BulkAssignChildrenResponseDto['failed'] = []

  // Create new children
  for (let i = 0; i < body.newChildren.length; i++) {
    const draft = body.newChildren[i]
    const firstName = typeof draft.firstName === 'string' ? draft.firstName.trim() : ''
    const lastName = typeof draft.lastName === 'string' ? draft.lastName.trim() : ''

    if (!firstName || !lastName) {
      failed.push({
        ref: `new[${i}]`,
        errorCode: 'INVALID_INPUT',
        reason: 'firstName and lastName are required',
      })
      continue
    }

    let birthDate: string | null = null
    if (draft.birthDate != null) {
      if (!DATE_PATTERN.test(draft.birthDate)) {
        failed.push({
          ref: `new[${i}]`,
          errorCode: 'INVALID_BIRTH_DATE',
          reason: 'birthDate must be in YYYY-MM-DD format',
        })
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

  // Assign all children (new + existing) to carer via relationships
  const allChildIds = [...createdChildren.map((c) => c.childId), ...body.existingChildIds]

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

  const result: BulkAssignChildrenResponseDto = {
    createdChildren: createdChildren.map((c) => ({
      id: c.childId,
      carerId: c.carerId,
      firstName: c.firstName,
      lastName: c.lastName,
      birthDate: c.birthDate ?? new Date().toISOString().slice(0, 10),
      notes: c.notes,
    })),
    assignedRelationships: assignedRelationships.map((r) => ({
      relationshipId: r.relationshipId,
      carerId: r.carerId,
      childId: r.childId,
      isActive: true,
    })),
    failed,
  }

  return ok(result, 201)
}
