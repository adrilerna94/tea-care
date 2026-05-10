import type { ApiRole, NavLink } from './types'

/** Returns true if href is the currently active route. Excluded for the logo (href="/"). */
export function isActive(pathname: string, href: string): boolean {
  if (href === '/') return false
  return pathname === href || pathname.startsWith(href + '/')
}

/**
 * Returns the sidebar navigation links for a given role.
 * This is the single source of truth for role-based navigation.
 */
export function getSidebarLinks(role: ApiRole): NavLink[] {
  const base: NavLink[] = [
    { id: 'dashboard', href: '/dashboard', label: 'Dashboard', icon: 'LayoutDashboard' },
    { id: 'activities', href: '/activities', label: 'Actividades', icon: 'Activity' },
  ]

  if (role === 'admin') {
    return [
      base[0],
      { id: 'admin-users', href: '/admin/users', label: 'Usuarios', icon: 'Users' },
      {
        id: 'admin-categories',
        href: '/admin/categories',
        label: 'Categorías',
        icon: 'FolderTree',
      },
      { id: 'admin-roles', href: '/admin/roles', label: 'Roles', icon: 'Shield' },
      {
        id: 'admin-activities',
        href: '/admin/activities',
        label: 'Actividades',
        icon: 'FileText',
      },
    ]
  }

  if (role === 'carer') {
    return [
      ...base,
      { id: 'sos', href: '/sos', label: 'SOS', icon: 'AlertCircle' },
      {
        id: 'therapists',
        href: '/therapists',
        label: 'Terapeutas',
        icon: 'HeartHandshake',
      },
    ]
  }

  // therapist: base links only
  return [...base, { id: 'carer', href: '/carers', label: 'Cuidadores', icon: 'Users' }]
}
