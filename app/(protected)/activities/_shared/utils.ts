import type {
  ActivityFilters,
  ActivityStats,
  ActivityStatus,
  CarerActivity,
  GroupedCarerActivity,
  GroupedChild,
} from './types'

type StatusKey = Exclude<ActivityStatus, null> | 'null'

export function formatDate(isoDate: string | null): string {
  if (!isoDate) return '—'
  return new Intl.DateTimeFormat('es-ES', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(isoDate))
}

export function formatShortDate(isoDate: string | null): string {
  if (!isoDate) return '—'
  return new Intl.DateTimeFormat('es-ES', {
    day: '2-digit',
    month: 'short',
  }).format(new Date(isoDate))
}

export const STATUS_LABELS: Record<StatusKey, string> = {
  completed: 'Completado',
  with_help: 'Con ayuda',
  not_completed: 'No completado',
  null: 'Sin registro',
}

export const STATUS_COLORS: Record<StatusKey, string> = {
  completed: 'bg-emerald-100 text-emerald-700',
  with_help: 'bg-amber-100 text-amber-700',
  not_completed: 'bg-red-100 text-red-700',
  null: 'bg-slate-100 text-slate-500',
}

export const PROGRESS_BAR_COLORS: Record<StatusKey, string> = {
  completed: 'bg-emerald-500',
  with_help: 'bg-amber-400',
  not_completed: 'bg-red-400',
  null: 'bg-slate-300',
}

export function getStatusKey(status: ActivityStatus): StatusKey {
  return status ?? 'null'
}

interface CategoryColors {
  bg: string
  fg: string
}

const CATEGORY_COLOR_MAP: Record<string, CategoryColors> = {
  'Higiene personal': { bg: 'bg-teal-100', fg: 'text-teal-600' },
  Vestirse: { bg: 'bg-blue-100', fg: 'text-blue-600' },
  Alimentación: { bg: 'bg-orange-100', fg: 'text-orange-600' },
  Movilidad: { bg: 'bg-purple-100', fg: 'text-purple-600' },
  Comunicación: { bg: 'bg-pink-100', fg: 'text-pink-600' },
}

const FALLBACK_CATEGORY_COLORS: CategoryColors = {
  bg: 'bg-slate-100',
  fg: 'text-slate-500',
}

export function getCategoryColors(name: string): CategoryColors {
  return CATEGORY_COLOR_MAP[name] ?? FALLBACK_CATEGORY_COLORS
}

export function getInitials(fullName: string): string {
  return fullName
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0])
    .join('')
    .toUpperCase()
}

export function filterActivities(
  activities: CarerActivity[],
  filters: ActivityFilters,
): CarerActivity[] {
  return activities.filter((activity) => {
    if (filters.search) {
      const q = filters.search.toLowerCase()
      const matchTitle = activity.title.toLowerCase().includes(q)
      const matchTherapist = activity.therapistFullName.toLowerCase().includes(q)
      if (!matchTitle && !matchTherapist) return false
    }

    if (
      filters.categories.length > 0 &&
      !filters.categories.includes(activity.categoryName)
    ) {
      return false
    }

    if (filters.statuses.length > 0) {
      if (!filters.statuses.includes(activity.currentStatus)) return false
    }

    if (filters.therapist && activity.therapistFullName !== filters.therapist) {
      return false
    }

    if (filters.specialty && activity.specialtyName !== filters.specialty) {
      return false
    }

    if (filters.dateFrom && activity.lastLogDate) {
      if (new Date(activity.lastLogDate) < new Date(filters.dateFrom)) return false
    }

    if (filters.dateTo && activity.lastLogDate) {
      if (new Date(activity.lastLogDate) > new Date(filters.dateTo)) return false
    }

    if (filters.onlyFavorites && !activity.isFavorite) {
      return false
    }

    return true
  })
}

export function computeActivityStats(activities: CarerActivity[]): ActivityStats {
  return {
    total: activities.length,
    completed: activities.filter((a) => a.currentStatus === 'completed').length,
    withHelp: activities.filter((a) => a.currentStatus === 'with_help').length,
    notRegistered: activities.filter((a) => a.currentStatus === null).length,
  }
}

export const CATEGORY_NAMES = [
  'Higiene personal',
  'Vestirse',
  'Alimentación',
  'Movilidad',
  'Comunicación',
] as const

export const STATUS_OPTIONS = [
  { value: 'completed', label: 'Completado' },
  { value: 'with_help', label: 'Con ayuda' },
  { value: 'not_completed', label: 'No completado' },
] as const

export const THERAPIST_OPTIONS = [
  'Elena López',
  'Carlos Martínez',
  'Ana Fernández',
] as const

export const SPECIALTY_OPTIONS = [
  'Logopedia',
  'Terapia Ocupacional',
  'Psicología',
] as const

function mapStepItems(arr: unknown[]): string[] {
  return arr
    .map((item) =>
      typeof item === 'object' && item !== null && 'description' in item
        ? String((item as Record<string, unknown>).description)
        : String(item),
    )
    .filter(Boolean)
}

export function parseSteps(raw: unknown): string[] {
  if (raw == null) return []
  if (Array.isArray(raw)) return mapStepItems(raw)
  if (typeof raw !== 'string') return []
  try {
    const parsed = JSON.parse(raw)
    if (Array.isArray(parsed)) return mapStepItems(parsed)
  } catch {
    // not JSON — fall through to plain-text path
  }
  return raw
    .split('\n')
    .map((s) => s.replace(/^\s*\d+[.)]\s*/, '').trim())
    .filter(Boolean)
}

export function groupCarerActivities(
  activities: CarerActivity[],
): GroupedCarerActivity[] {
  const map = new Map<string, GroupedCarerActivity>()

  for (const act of activities) {
    const existing = map.get(act.activityId)

    const child: GroupedChild = {
      userActivityId: act.userActivityId,
      childId: act.childId ?? '',
      childFirstName: act.childFirstName ?? null,
      childLastName: act.childLastName ?? null,
      childFullName: act.childFullName ?? null,
      currentStatus: act.currentStatus,
      progressPercentage: act.progressPercentage,
      totalLogs: act.totalLogs,
      lastLogDate: act.lastLogDate,
      lastNotes: act.lastNotes,
      isFavorite: act.isFavorite,
      createdByUsername: act.createdByUsername ?? null,
    }

    if (!existing) {
      map.set(act.activityId, {
        activityId: act.activityId,
        title: act.title,
        categoryId: act.categoryId,
        categoryName: act.categoryName,
        categoryImageUrl: act.categoryImageUrl,
        objective: act.objective,
        fullDescription: act.fullDescription,
        steps: act.steps,
        materials: act.materials,
        estimatedMinutes: act.estimatedMinutes,
        therapistId: act.therapistId,
        therapistFullName: act.therapistFullName,
        therapistEmail: act.therapistEmail,
        specialtyName: act.specialtyName,
        activityCreatedAt: act.activityCreatedAt,
        activityUpdatedAt: act.activityUpdatedAt,
        representativeRow: act,
        children: act.childId ? [child] : [],
        isFavorite: act.isFavorite,
        totalLogs: act.totalLogs,
        completedCount: act.completedCount,
        withHelpCount: act.withHelpCount,
        notCompletedCount: act.notCompletedCount,
        progressPercentage: act.progressPercentage,
        currentStatus: act.currentStatus,
        lastLogDate: act.lastLogDate,
        lastNotes: act.lastNotes,
      })
    } else {
      if (act.childId) existing.children.push(child)
      existing.totalLogs += act.totalLogs
      existing.completedCount += act.completedCount
      existing.withHelpCount += act.withHelpCount
      existing.notCompletedCount += act.notCompletedCount
      existing.isFavorite = existing.isFavorite || act.isFavorite
      existing.progressPercentage =
        existing.totalLogs === 0
          ? 0
          : Math.round((existing.completedCount * 100) / existing.totalLogs)
      if (
        act.lastLogDate &&
        (!existing.lastLogDate || act.lastLogDate > existing.lastLogDate)
      ) {
        existing.lastLogDate = act.lastLogDate
        existing.currentStatus = act.currentStatus
        existing.lastNotes = act.lastNotes
      }
    }
  }

  return Array.from(map.values())
}
