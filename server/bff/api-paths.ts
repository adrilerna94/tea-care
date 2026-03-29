import 'server-only'

export const BFF_API = {
  csrfToken: '/auth/csrf-token',
  login: '/auth/login',
  register: '/auth/register',
  logout: '/auth/logout',
} as const
