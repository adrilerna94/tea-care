export type ActivityStatus = 'completed' | 'with_help' | 'not_completed' | null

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

  childId: string | null
  childFirstName: string | null
  childLastName: string | null
  childFullName: string | null

  createdBy: string | null
  createdByUsername: string | null
  createdByRole: 'therapist' | 'carer' | 'admin' | null
  createdByFullName: string | null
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

export interface RegisterLogFormData {
  status: Exclude<ActivityStatus, null>
  notes: string
  date: string
}

export interface ActivityStats {
  total: number
  completed: number
  withHelp: number
  notRegistered: number
}

export interface GroupedChild {
  userActivityId: string
  childId: string
  childFirstName: string | null
  childLastName: string | null
  childFullName: string | null
  currentStatus: ActivityStatus
  progressPercentage: number
  totalLogs: number
  lastLogDate: string | null
  lastNotes: string | null
  isFavorite: boolean
  createdByUsername: string | null
}

export interface GroupedCarerActivity {
  activityId: string
  title: string
  categoryId: number
  categoryName: string
  categoryImageUrl: string | null
  objective: string | null
  fullDescription: string | null
  steps: string | null
  materials: string | null
  estimatedMinutes: number | null
  therapistId: string
  therapistFullName: string
  therapistEmail: string
  specialtyName: string | null
  activityCreatedAt: string
  activityUpdatedAt: string | null
  representativeRow: CarerActivity
  children: GroupedChild[]
  isFavorite: boolean
  totalLogs: number
  completedCount: number
  withHelpCount: number
  notCompletedCount: number
  progressPercentage: number
  currentStatus: ActivityStatus
  lastLogDate: string | null
  lastNotes: string | null
}
