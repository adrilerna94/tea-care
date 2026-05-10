import type { NextRequest } from 'next/server'
import type { Relationship } from '@/types/api'
import { err, ok } from '@/lib/api-helpers'
import { relationships } from './data'

type CreateRelationshipBody = {
  childId?: unknown
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ carerId: string }> },
) {
  const { carerId } = await params

  let body: CreateRelationshipBody
  try {
    body = (await request.json()) as CreateRelationshipBody
  } catch {
    return err('Invalid JSON body', 400)
  }

  const childId = typeof body.childId === 'string' ? body.childId.trim() : ''
  if (!childId) {
    return err('childId is required', 400)
  }

  const created: Relationship = {
    relationshipId: crypto.randomUUID(),
    carerId,
    childId,
    createdAt: new Date().toISOString(),
  }
  relationships.push(created)
  return ok(created, 201)
}
