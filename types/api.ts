export type Specialty = {
  specialtyId: number
  name: string
}

// export type TherapistCarerRelationship = {
//   relationshipId: string
//   therapistId: string
//   carerId: string
//   assignedBy: string | null
//   createdAt: string
//   isActive: boolean
// }

// export type TherapistCarerView = {
//   relationshipId: string
//   therapistId: string
//   therapistName: string
//   carerId: string
//   carerUserName: string
//   carerEmail: string
//   carerFirstName: string
//   carerLastName: string
//   carerFullName: string | null
//   assignedAt: string
//   assignedBy: string | null
//   totalAssignedActivities: number
//   completedActivities: number
//   inProgressActivities: number
//   notCompletedActivities: number
//   withHelpActivities: number
//   progressPercentage: number
//   isRelationshipActive: boolean
//   carerCity?: string | null
//   carerProvince?: string | null
//   carerPhone?: string | null
// }

export type ActivityStatus = 'completed' | 'with_help' | 'not_completed'

export type CarerActivitiesView = {
  userActivityId: string
  activityId: string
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
  title: string
  objective: string | null
  fullDescription: string | null
  steps: string | null
  materials: string | null
  estimatedMinutes: number | null
  currentStatus: ActivityStatus | null
  lastLogDate: string | null
  lastNotes: string | null
  completedCount: number
  withHelpCount: number
  notCompletedCount: number
  totalLogs: number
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

export type Child = {
  childId: string
  carerId: string
  firstName: string
  lastName: string
  fullName: string
  birthDate: string | null
  notes: string | null
  createdAt: string
  isDeleted?: boolean
}

export type UserActivity = {
  userActivityId: string
  userId: string
  activityId: string
  childId: string | null
  createdAt: string
  isDeleted: boolean
}

export type ActivityLog = {
  activityLogId: string
  userActivityId: string
  logDate: string
  statusId: ActivityStatus
  notes: string | null
  createdAt: string
}

export type UserActivityFavorite = {
  userActivityFavoriteId: string
  userId: string
  activityId: string
  createdAt: string
  isDeleted: boolean
}

export type Relationship = {
  relationshipId: string
  carerId: string
  childId: string
  createdAt: string
}

export type ApiResponse<T> = {
  success: boolean
  data: T | null
  message: string
  errors: string[]
}

export type NewChildItemDto = {
  firstName: string
  lastName: string
  birthDate?: string
  notes?: string
}

export type BulkAssignChildrenDto = {
  newChildren: NewChildItemDto[]
  existingChildIds: string[]
}

export type ChildDto = {
  id: string
  carerId: string
  firstName: string
  lastName: string
  birthDate: string
  notes: string | null
}

export type RelationshipResponseDto = {
  relationshipId: string
  carerId: string
  childId: string
  isActive: boolean
}

export type BulkChildFailureDto = {
  ref: string
  errorCode: string
  reason: string
}

export type BulkAssignChildrenResponseDto = {
  createdChildren: ChildDto[]
  assignedRelationships: RelationshipResponseDto[]
  failed: BulkChildFailureDto[]
}

export type CreateCarerChildRelationshipDto = {
  carerId: string
  childId: string
}

export type CarerActivityAssignmentItemDto = {
  activityId: string
  childId: string
}

export type CarerBulkAssignActivityDto = {
  assignments: CarerActivityAssignmentItemDto[]
}

export type CarerBulkAssignmentResultDto = {
  activityId: string
  childId: string
  userActivityId: string | null
  status: 'created' | 'already_exists' | 'failed'
  errorCode?: string
  errorMessage?: string
}

export type CarerBulkAssignActivityResponseDto = {
  created: number
  alreadyExists: number
  failed: number
  results: CarerBulkAssignmentResultDto[]
}

export type UserActivityLogDto = {
  id: string
  userActivityId: string
  status: string
  notes: string | null
  createdAt: string
}

export type ListResponse<T> = {
  data: T[]
  total: number
  page: number
  limit: number
}

export type SingleResponse<T> = {
  data: T
}

export type ErrorResponse = {
  error: string
}
