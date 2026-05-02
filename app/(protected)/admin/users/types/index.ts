export type UserRole = 'admin' | 'therapist' | 'caregiver'
export type UserStatus = 'active' | 'inactive'

export type UserRoleFilter = UserRole | 'all'
export type UserStatusFilter = UserStatus | 'all'

export type RoleFilterOption = { value: string; label: string }

export const ROLE_DISPLAY_LABELS: Record<UserRole, string> = {
  admin: 'Administrador',
  therapist: 'Terapeuta',
  caregiver: 'Cuidador',
}

/** Coincide con `UserExtendedResponse` del API (.NET, serialización camelCase). */
export interface UserExtendedResponse {
  userId: string
  firstName: string
  lastName: string
  address?: string | null
  postalCode?: string | null
  city?: string | null
  municipality?: string | null
  province?: string | null
  phone?: string | null
  createdAt: string
  lastUpdateAt?: string | null
  isDeleted: boolean
}

/** Coincide con `UserListResponse` del API (listado admin). */
export interface User {
  id: string
  email: string
  userName: string
  isActive: boolean
  role: string
  extended: UserExtendedResponse | null
}

/** Nombre para mostrar: perfil extendido o, si falta, usuario/email. */
export function getUserDisplayName(user: User): string {
  const ext = user.extended
  if (ext) {
    const full = `${ext.firstName} ${ext.lastName}`.trim()
    if (full) return full
  }
  return user.userName || user.email
}

/**
 * Interpreta el nombre de rol que devuelve el backend para alinearlo con el filtro UI.
 * Ajusta sinónimos si en BD usáis otros literales.
 */
export function normalizeApiRoleToFilter(role: string): UserRoleFilter {
  const n = role.trim().toLowerCase()
  if (n.includes('admin') || n.includes('administrador')) return 'admin'
  if (n.includes('therap') || n.includes('terapeuta')) return 'therapist'
  if (n === 'carer' || n.includes('caregiv') || n.includes('cuidador')) return 'caregiver'
  return 'all'
}
