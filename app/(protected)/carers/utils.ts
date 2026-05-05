import type { TherapistCarerView } from '@/types/api'
import type {
  ActivityStatus,
  CarerFilters,
  StatusKey,
  TherapistCarerStats,
} from './types'

export function isCarerAlreadyAssigned(
  carerId: string,
  therapistCarers: TherapistCarerView[],
): boolean {
  return therapistCarers.some((c) => c.carerId === carerId)
}

export function getStatusKey(s: ActivityStatus): StatusKey {
  return s ?? 'null'
}

export function getInitials(n: string): string {
  return n
    .split(' ')
    .slice(0, 2)
    .map((x) => x[0])
    .join('')
    .toUpperCase()
}

export function formatDate(d: string | null): string {
  if (!d) return '—'
  return new Intl.DateTimeFormat('es-ES', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(d))
}

export function formatShortDate(d: string | null): string {
  if (!d) return '—'
  return new Intl.DateTimeFormat('es-ES', {
    day: '2-digit',
    month: 'short',
  }).format(new Date(d))
}

export function deriveCarerStatus(c: TherapistCarerView): ActivityStatus {
  if (c.totalAssignedActivities === 0) return null
  if (c.progressPercentage === 100) return 'completed'
  if (c.progressPercentage > 0) return 'with_help'
  return 'not_completed'
}

export function filterCarers(
  carers: TherapistCarerView[],
  f: CarerFilters,
): TherapistCarerView[] {
  return carers.filter((c) => {
    if (f.search) {
      const q = f.search.toLowerCase()
      if (
        !(c.carerFullName ?? '').toLowerCase().includes(q) &&
        !c.carerEmail.toLowerCase().includes(q)
      )
        return false
    }
    if (f.city && c.carerCity !== f.city) return false
    if (f.progressStatus) {
      const p = c.progressPercentage
      if (f.progressStatus === 'completed' && p !== 100) return false
      if (f.progressStatus === 'in_progress' && !(p > 0 && p < 100)) return false
      if (f.progressStatus === 'not_started' && p !== 0) return false
    }
    return true
  })
}

export function computeTherapistStats(carers: TherapistCarerView[]): TherapistCarerStats {
  return {
    totalCarers: carers.length,
    activeCarers: carers.filter((c) => c.isRelationshipActive).length,
    totalAssignedActivities: carers.reduce((s, c) => s + c.totalAssignedActivities, 0),
    avgProgressPercentage:
      carers.length === 0
        ? 0
        : Math.round(
            carers.reduce((s, c) => s + c.progressPercentage, 0) / carers.length,
          ),
  }
}
