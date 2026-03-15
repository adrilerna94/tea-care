export type UserRole = 'admin' | 'therapist' | 'caregiver'
export type UserStatus = 'active' | 'inactive' | 'pending'

export type UserRoleFilter = UserRole | 'all'
export type UserStatusFilter = UserStatus | 'all'

export interface AdminUser {
  id: string
  fullName: string
  email: string
  role: UserRole
  status: UserStatus
}
