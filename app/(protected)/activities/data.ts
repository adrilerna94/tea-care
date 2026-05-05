import type { CarerActivity, ListResponse, TherapistActivityView } from './types'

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

// TODO: replace mock import with native fetch when endpoint exists:
// GET ${baseUrl}/therapist/${therapistId}/activities
export async function getTherapistActivities(
  _therapistId: string,
): Promise<TherapistActivityView[]> {
  const { MOCK_THERAPIST_ACTIVITIES } = await import('./_views/therapist/constants')
  return MOCK_THERAPIST_ACTIVITIES
}
