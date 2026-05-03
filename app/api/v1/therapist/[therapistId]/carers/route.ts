import type { NextRequest } from 'next/server'
import type { TherapistCarerView } from '@/types/api'
import { err, filterBySearch, okList, paginate } from '@/lib/api-helpers'
import { therapistCarerView } from './data'

const therapistSpecialty: Record<string, string> = {
  'therapist-001': 'Logopeda especializado/a en TEA',
  'therapist-002': 'Psicólogo/a especializado/a en TEA',
  'therapist-003': 'Psicopedagogo/a',
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ therapistId: string }> },
) {
  const { therapistId } = await params
  if (!therapistId) {
    return err('therapistId is required', 400)
  }

  const { searchParams } = new URL(request.url)
  const search = searchParams.get('search')
  const specialty = searchParams.get('specialty')
  const progressStatus = searchParams.get('progressStatus')
  const isActiveParam = searchParams.get('isActive') ?? 'true'
  const isActive = isActiveParam !== 'false'

  let filtered: TherapistCarerView[] = therapistCarerView.filter(
    (row) => row.therapistId === therapistId && row.isRelationshipActive === isActive,
  )

  if (specialty) {
    const known = therapistSpecialty[therapistId]
    if (known !== specialty) {
      filtered = []
    }
  }

  if (progressStatus === 'completed') {
    filtered = filtered.filter((row) => row.progressPercentage === 100)
  } else if (progressStatus === 'in_progress') {
    filtered = filtered.filter(
      (row) => row.progressPercentage > 0 && row.progressPercentage < 100,
    )
  } else if (progressStatus === 'not_completed') {
    filtered = filtered.filter((row) => row.progressPercentage === 0)
  }

  filtered = filterBySearch(filtered, search, ['carerFullName', 'carerEmail'])

  return okList(paginate(filtered, searchParams.get('page'), searchParams.get('limit')))
}
