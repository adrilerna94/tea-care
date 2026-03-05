export type Role = 'admin' | 'terapeuta' | 'cuidador'

export type User = {
  id: string
  email: string
  role: Role
}

export type Session = {
  user: User
}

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

/** Role from API: admin | terapeuta | cuidador */
export type ApiRole = 'admin' | 'terapeuta' | 'cuidador'
export type LoginBody = { email?: string; password?: string }

export type AuthUser = {
  id: string
  email: string
  name: string
}

export type AuthData = {
  accessToken: string
  role: ApiRole
  user: AuthUser
}
