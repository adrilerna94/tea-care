export type UserRole = 'admin' | 'therapist' | 'caregiver'
export type UserStatus = 'active' | 'inactive' | 'pending'

export interface AdminUser {
  id: string
  fullName: string
  email: string
  role: UserRole
  status: UserStatus
}
