import type { ApiRole, NavLink } from './types'

/** Comprueba si href es la ruta activa. Excluir para el logo (href="/"). */
export function isActive(pathname: string, href: string): boolean {
  if (href === '/') return false
  return pathname === href || pathname.startsWith(href + '/')
}

export function getSidebarLinks(role: ApiRole): NavLink[] {
  const base: NavLink[] = [
    { id: 'dashboard', href: '/dashboard', label: 'Dashboard', icon: 'LayoutDashboard' },
    { id: 'activities', href: '/activities', label: 'Actividades', icon: 'Activity' },
  ]

  if (role === 'admin') {
    return [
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

  if (role === 'cuidador') {
    return [...base, { id: 'sos', href: '/sos', label: 'SOS', icon: 'AlertCircle' }]
  }

  // terapeuta: solo base
  return base
}
