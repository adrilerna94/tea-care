// ── Shared ────────────────────────────────────────────────────────────────────
export type ActivityStatus = 'completed' | 'with_help' | 'not_completed' | null
export type StatusKey = Exclude<ActivityStatus, null> | 'null'

export const STATUS_LABELS: Record<StatusKey, string> = {
  completed: 'Completado',
  with_help: 'Con ayuda',
  not_completed: 'No completado',
  null: 'Sin registro',
}
export const STATUS_COLORS: Record<StatusKey, string> = {
  completed: 'bg-green-100 text-green-700',
  with_help: 'bg-amber-100 text-amber-700',
  not_completed: 'bg-red-100 text-red-700',
  null: 'bg-slate-100 text-slate-500',
}
export const PROGRESS_BAR_COLORS: Record<StatusKey, string> = {
  completed: 'bg-green-500',
  with_help: 'bg-amber-400',
  not_completed: 'bg-red-400',
  null: 'bg-slate-300',
}
export function getStatusKey(status: ActivityStatus): StatusKey {
  return status ?? 'null'
}

export interface CategoryColors {
  bg: string
  fg: string
}
export const CATEGORY_COLOR_MAP: Record<string, CategoryColors> = {
  'Higiene personal': { bg: 'bg-teal-100', fg: 'text-teal-600' },
  Vestirse: { bg: 'bg-blue-100', fg: 'text-blue-600' },
  Alimentación: { bg: 'bg-orange-100', fg: 'text-orange-600' },
  Movilidad: { bg: 'bg-purple-100', fg: 'text-purple-600' },
  Comunicación: { bg: 'bg-pink-100', fg: 'text-pink-600' },
}
export const FALLBACK_CATEGORY_COLORS: CategoryColors = {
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

// ── Carer view types (used by _views/carer/ — do not remove) ─────────────────
export interface CarerActivity {
  userActivityId: string
  carerId: string
  therapistId: string
  therapistUserName: string
  therapistFirstName: string
  therapistLastName: string
  therapistFullName: string
  therapistEmail: string
  specialtyName: string | null
  categoryId: number
  categoryName: string
  categoryImageUrl: string | null
  activityId: string
  title: string
  objective: string | null
  fullDescription: string | null
  steps: string | null
  materials: string | null
  estimatedMinutes: number | null
  currentStatus: ActivityStatus
  lastLogDate: string | null
  lastNotes: string | null
  totalLogs: number
  completedCount: number
  withHelpCount: number
  notCompletedCount: number
  progressPercentage: number
  isFavorite: boolean
  assignedAt: string
  activityCreatedAt: string
  activityUpdatedAt: string | null
}
export interface ActivityFilters {
  search: string
  categories: string[]
  statuses: ActivityStatus[]
  therapist: string
  specialty: string
  dateFrom: string
  dateTo: string
  onlyFavorites: boolean
}
export interface ActivityStats {
  total: number
  completed: number
  withHelp: number
  notRegistered: number
}
export interface RegisterLogFormData {
  status: Exclude<ActivityStatus, null>
  notes: string
  date: string
}

// ── Therapist view types ──────────────────────────────────────────────────────
export interface CarerAssignment {
  carerId: string
  carerFullName: string
  carerEmail: string
  userActivityId: string
  currentStatus: ActivityStatus
  progressPercentage: number
  lastLogDate: string | null
  lastNotes: string | null
  totalLogs: number
  completedCount: number
  withHelpCount: number
  notCompletedCount: number
  childFullName: string | null
}
export interface TherapistActivityView {
  activityId: string
  title: string
  objective: string | null
  fullDescription: string | null
  steps: string | null
  materials: string | null
  estimatedMinutes: number | null
  categoryId: number
  categoryName: string
  categoryImageUrl: string | null
  activityCreatedAt: string
  activityUpdatedAt: string | null
  carerAssignments: CarerAssignment[]
  totalAssigned: number
  avgProgress: number
  completedCount: number
  withHelpCount: number
  notCompletedCount: number
  notStartedCount: number
}
export interface TherapistActivityFilters {
  search: string
  categoryId: string
  progressStatus: '' | 'completed' | 'in_progress' | 'not_started'
}
export interface TherapistActivityStats {
  totalActivities: number
  totalAssignments: number
  avgProgress: number
  fullyCompleted: number
}

// ── API envelopes ─────────────────────────────────────────────────────────────
export type ListResponse<T> = {
  data: T[]
  total: number
  page: number
  limit: number
}
export type SingleResponse<T> = { data: T }
