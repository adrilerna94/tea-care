import type { AdminUser } from './types'

export const mockUsers: AdminUser[] = [
  {
    id: '1',
    fullName: 'Admin',
    email: 'admin@gmail.com',
    role: 'admin',
    status: 'active',
  },
  {
    id: '2',
    fullName: 'Terapeuta',
    email: 'terapeuta@gmail.com',
    role: 'therapist',
    status: 'active',
  },
  {
    id: '3',
    fullName: 'Cuidador',
    email: 'cuidador@gmail.com',
    role: 'caregiver',
    status: 'active',
  },
]
