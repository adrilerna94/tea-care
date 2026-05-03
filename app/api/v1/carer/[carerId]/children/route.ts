import type { NextRequest } from 'next/server'
import type { Child } from '@/types/api'
import { err, ok, okList, paginate } from '@/lib/api-helpers'
import { children } from './data'

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ carerId: string }> },
) {
  const { carerId } = await params
  const filtered = children.filter((child) => child.carerId === carerId)
  const { searchParams } = new URL(request.url)
  return okList(paginate(filtered, searchParams.get('page'), searchParams.get('limit')))
}

type CreateChildBody = {
  firstName?: unknown
  lastName?: unknown
  birthDate?: unknown
  notes?: unknown
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ carerId: string }> },
) {
  const { carerId } = await params

  let body: CreateChildBody
  try {
    body = (await request.json()) as CreateChildBody
  } catch {
    return err('Invalid JSON body', 400)
  }

  const firstName = typeof body.firstName === 'string' ? body.firstName.trim() : ''
  const lastName = typeof body.lastName === 'string' ? body.lastName.trim() : ''
  if (!firstName || !lastName) {
    return err('firstName and lastName are required', 400)
  }

  let birthDate: string | null = null
  if (body.birthDate != null) {
    if (typeof body.birthDate !== 'string' || !DATE_PATTERN.test(body.birthDate)) {
      return err('birthDate must be in YYYY-MM-DD format', 400)
    }
    birthDate = body.birthDate
  }

  const notes =
    typeof body.notes === 'string' && body.notes.trim().length > 0
      ? body.notes.trim()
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
  return ok(created, 201)
}
