import type { NextRequest } from 'next/server'
import type { TherapistCarerRelationship } from '@/types/api'
import { err, ok, okList, paginate } from '@/lib/api-helpers'
import { relationships } from './data'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const therapistId = searchParams.get('therapistId')
  const carerId = searchParams.get('carerId')
  const isActiveParam = searchParams.get('isActive') ?? 'true'
  const isActive = isActiveParam !== 'false'

  let filtered = relationships.filter((rel) => rel.isActive === isActive)
  if (therapistId) {
    filtered = filtered.filter((rel) => rel.therapistId === therapistId)
  }
  if (carerId) {
    filtered = filtered.filter((rel) => rel.carerId === carerId)
  }

  return okList(paginate(filtered, searchParams.get('page'), searchParams.get('limit')))
}

type CreateRelationshipBody = {
  therapistId?: unknown
  carerId?: unknown
  assignedBy?: unknown
}

export async function POST(request: NextRequest) {
  let body: CreateRelationshipBody
  try {
    body = (await request.json()) as CreateRelationshipBody
  } catch {
    return err('Invalid JSON body', 400)
  }

  const therapistId = typeof body.therapistId === 'string' ? body.therapistId.trim() : ''
  const carerId = typeof body.carerId === 'string' ? body.carerId.trim() : ''
  if (!therapistId || !carerId) {
    return err('therapistId and carerId are required', 400)
  }

  const duplicate = relationships.find(
    (rel) =>
      rel.therapistId === therapistId && rel.carerId === carerId && rel.isActive === true,
  )
  if (duplicate) {
    return err('Relationship already exists', 409)
  }

  const assignedBy =
    typeof body.assignedBy === 'string' && body.assignedBy.trim().length > 0
      ? body.assignedBy.trim()
      : null

  const created: TherapistCarerRelationship = {
    relationshipId: crypto.randomUUID(),
    therapistId,
    carerId,
    assignedBy,
    createdAt: new Date().toISOString(),
    isActive: true,
  }
  relationships.push(created)
  return ok(created, 201)
}
