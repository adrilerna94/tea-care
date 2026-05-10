'use server'

import type {
  Child,
  BulkAssignChildrenRequest,
  BulkAssignChildrenResult,
  ListResponse,
} from '@/types/api'
import type { CarerActivity } from '../../_shared/types'

export async function getCarerChildrenAction(carerId: string): Promise<Child[]> {
  const baseUrl = process.env.NEXT_PUBLIC_MOCK_API_BASE_URL
  const res = await fetch(`${baseUrl}/carer/${carerId}/children`)
  if (!res.ok) throw new Error(`HTTP ${res.status}: failed to fetch children`)
  const json: ListResponse<Child> = await res.json()
  return json.data
}

export async function bulkAssignChildrenAction(
  carerId: string,
  dto: BulkAssignChildrenRequest,
): Promise<BulkAssignChildrenResult> {
  const baseUrl = process.env.NEXT_PUBLIC_MOCK_API_BASE_URL
  const res = await fetch(`${baseUrl}/carer/${carerId}/children/bulk`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dto),
  })
  if (!res.ok) throw new Error(`HTTP ${res.status}: failed to bulk assign children`)
  const json = (await res.json()) as { data: BulkAssignChildrenResult }
  return json.data
}

export async function getCarerActivitiesAction(carerId: string): Promise<CarerActivity[]> {
  const baseUrl = process.env.NEXT_PUBLIC_MOCK_API_BASE_URL
  const res = await fetch(`${baseUrl}/carer/${carerId}/activities`, {
    cache: 'no-store',
  })
  if (!res.ok) throw new Error(`HTTP ${res.status}: failed to fetch activities`)
  const json = (await res.json()) as { data: CarerActivity[] }
  return json.data
}

export async function deleteActivityAssignmentAction(
  carerId: string,
  userActivityId: string,
): Promise<void> {
  const baseUrl = process.env.NEXT_PUBLIC_MOCK_API_BASE_URL
  const res = await fetch(`${baseUrl}/carer/${carerId}/activities/${userActivityId}`, {
    method: 'DELETE',
  })
  if (!res.ok && res.status !== 204) {
    throw new Error(`HTTP ${res.status}: failed to delete activity assignment`)
  }
}

export async function deleteChildAction(carerId: string, childId: string): Promise<void> {
  const baseUrl = process.env.NEXT_PUBLIC_MOCK_API_BASE_URL
  const res = await fetch(`${baseUrl}/carer/${carerId}/children/${childId}`, {
    method: 'DELETE',
  })
  if (!res.ok && res.status !== 204) {
    throw new Error(`HTTP ${res.status}: failed to delete child`)
  }
}
