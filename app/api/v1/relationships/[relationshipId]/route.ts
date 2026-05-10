import type { NextRequest } from 'next/server'
import { err, ok } from '@/lib/api-helpers'
import { relationships } from '../data'

type UpdateRelationshipBody = {
  isActive?: unknown
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ relationshipId: string }> },
) {
  const { relationshipId } = await params

  let body: UpdateRelationshipBody
  try {
    body = (await request.json()) as UpdateRelationshipBody
  } catch {
    return err('Invalid JSON body', 400)
  }

  if (typeof body.isActive !== 'boolean') {
    return err('isActive must be a boolean', 400)
  }

  const target = relationships.find((rel) => rel.relationshipId === relationshipId)
  if (!target) {
    return err('Relationship not found', 404)
  }

  target.isActive = body.isActive
  return ok(target)
}
