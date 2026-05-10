import type { NextRequest } from 'next/server'
import type { Child, ChildDto } from '@/types/api'
import { err, ok } from '@/lib/api-helpers'
import { children } from '../carer/[carerId]/children/data'

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>
  try {
    body = (await request.json()) as Record<string, unknown>
  } catch {
    return err('Invalid JSON body', 400)
  }

  const carerId = typeof body.carerId === 'string' ? body.carerId.trim() : ''
  if (!carerId) return err('carerId is required', 400)

  const firstName = typeof body.firstName === 'string' ? body.firstName.trim() : ''
  const lastName = typeof body.lastName === 'string' ? body.lastName.trim() : ''
  if (!firstName || !lastName) return err('firstName and lastName are required', 400)

  const birthDateRaw = body.birthDate
  if (
    !birthDateRaw ||
    typeof birthDateRaw !== 'string' ||
    !DATE_PATTERN.test(birthDateRaw.slice(0, 10))
  ) {
    return err('birthDate must be a valid date (YYYY-MM-DD)', 400)
  }
  const birthDate = birthDateRaw.slice(0, 10)

  const notes =
    typeof body.notes === 'string' && body.notes.trim().length > 0
      ? body.notes.trim()
      : null

  const newChild: Child = {
    childId: crypto.randomUUID(),
    carerId,
    firstName,
    lastName,
    fullName: `${firstName} ${lastName}`,
    birthDate,
    notes,
    createdAt: new Date().toISOString(),
  }
  children.push(newChild)

  const result: ChildDto = {
    id: newChild.childId,
    carerId: newChild.carerId,
    firstName: newChild.firstName,
    lastName: newChild.lastName,
    birthDate: newChild.birthDate ?? birthDate,
    notes: newChild.notes,
  }

  return ok(result, 201)
}
