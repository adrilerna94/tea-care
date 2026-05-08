import type { CarerActivity, ListResponse } from './types'

export async function getCarerActivities(carerId: string): Promise<CarerActivity[]> {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_MOCK_API_BASE_URL
    const res = await fetch(`${baseUrl}/carer/${carerId}/activities`)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const json: ListResponse<CarerActivity> = await res.json()
    return json.data
  } catch {
    const { MOCK_CARER_ACTIVITIES } = await import('./_views/carer/constants')
    return MOCK_CARER_ACTIVITIES as CarerActivity[]
  }
}
