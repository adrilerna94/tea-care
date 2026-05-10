import type { FieldError } from '@/hooks/use-form'
import type { LoginFormValues } from '@/schema'

/** Icon name from lucide-react */
export type NavLinkIcon =
  | 'LayoutDashboard'
  | 'Activity'
  | 'Users'
  | 'FolderTree'
  | 'Shield'
  | 'FileText'
  | 'AlertCircle'
  | 'HeartHandshake'
export type NavLink = {
  id: string
  href: string
  label: string
  icon: NavLinkIcon
}

/** Single role from the API. */
export type AuthRole = 'therapist' | 'carer' | 'admin'

/** Alias for existing imports (`sidebar`, `utils`). */
export type ApiRole = AuthRole

export type AuthUser = {
  id: number
  email: string
  userName: string
  fullName: string
  role: AuthRole
}

/**
 * Body from POST /auth/login | /auth/register.
 * `token` is ignored on the server when building the BFF session (not sent to the client as state).
 */
export type AuthLoginResponse = {
  id: number
  email: string
  userName: string
  fullName: string
  role: AuthRole
  token?: string
}

export type LoginPayload = LoginFormValues

/** DTO shape expected by the ASP.NET register endpoint. */
export type RegisterPayload = {
  Email: string
  Password: string
  UserName: string
  Role: string
  FirstName: string
  LastName: string
  Address?: string
  PostalCode?: string
  City?: string
  Municipality?: string
  Province?: string
  Phone?: string
}

export type ActionSuccess = { success: true }
export type ActionFailure = {
  success: false
  globalError?: string
  fieldErrors?: FieldError[]
}
export type ActionResult = ActionSuccess | ActionFailure

export type ActionDataSuccess<T> = { success: true; data: T }
export type ActionDataResult<T> = ActionDataSuccess<T> | ActionFailure
