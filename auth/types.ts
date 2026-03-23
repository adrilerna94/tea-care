/** Icon name from lucide-react */
export type NavLinkIcon =
  | 'LayoutDashboard'
  | 'Activity'
  | 'Users'
  | 'FolderTree'
  | 'Shield'
  | 'FileText'
  | 'AlertCircle'

export type NavLink = {
  id: string
  href: string
  label: string
  icon: NavLinkIcon
}

/** Role values as returned by the backend API. */
export type ApiRole = 'therapist' | 'carer' | 'admin'

/** DTO returned by POST /api/v1/auth/login and POST /api/v1/auth/register */
export type AuthResponse = {
  id: number
  email: string
  userName: string
  fullName: string
  token: string
  role: ApiRole
}
