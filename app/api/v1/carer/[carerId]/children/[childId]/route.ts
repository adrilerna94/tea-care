import type { NextRequest } from 'next/server'
import { err, ok } from '@/lib/api-helpers'
import { children } from '../data'

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ carerId: string; childId: string }> },
) {
  const { carerId, childId } = await params
  const child = children.find((c) => c.carerId === carerId && c.childId === childId)
  if (!child) {
    return err('Child not found', 404)
  }
  return ok(child)
}

type UpdateChildBody = {
  firstName?: unknown
  lastName?: unknown
  birthDate?: unknown
  notes?: unknown
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ carerId: string; childId: string }> },
) {
  const { carerId, childId } = await params

  let body: UpdateChildBody
  try {
    body = (await request.json()) as UpdateChildBody
  } catch {
    return err('Invalid JSON body', 400)
  }

  const child = children.find((c) => c.carerId === carerId && c.childId === childId)
  if (!child) {
    return err('Child not found', 404)
  }

  let nameChanged = false

  if (body.firstName !== undefined) {
    if (typeof body.firstName !== 'string' || body.firstName.trim().length === 0) {
      return err('firstName must be a non-empty string', 400)
    }
    child.firstName = body.firstName.trim()
    nameChanged = true
  }

  if (body.lastName !== undefined) {
    if (typeof body.lastName !== 'string' || body.lastName.trim().length === 0) {
      return err('lastName must be a non-empty string', 400)
    }
    child.lastName = body.lastName.trim()
    nameChanged = true
  }

  if (body.birthDate !== undefined) {
    if (body.birthDate === null) {
      child.birthDate = null
    } else if (typeof body.birthDate !== 'string' || !DATE_PATTERN.test(body.birthDate)) {
      return err('birthDate must be in YYYY-MM-DD format', 400)
    } else {
      child.birthDate = body.birthDate
    }
  }

  if (body.notes !== undefined) {
    if (body.notes === null) {
      child.notes = null
    } else if (typeof body.notes !== 'string') {
      return err('notes must be a string or null', 400)
    } else {
      child.notes = body.notes
    }
  }

  if (nameChanged) {
    child.fullName = `${child.firstName} ${child.lastName}`
  }

  return ok(child)
}
