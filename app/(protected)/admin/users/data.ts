import type { AdminUser } from './types'

export const mockUsers: AdminUser[] = [
  {
    id: '1',
    fullName: 'AdminName',
    email: 'admin@gmail.com',
    role: 'admin',
    status: 'active',
  },
  {
    id: '2',
    fullName: 'TerapeutaName',
    email: 'terapeuta@gmail.com',
    role: 'therapist',
    status: 'active',
  },
  {
    id: '3',
    fullName: 'CuidadorName',
    email: 'cuidador@gmail.com',
    role: 'caregiver',
    status: 'active',
  },
  {
    id: '4',
    fullName: 'CuidadorName2',
    email: 'cuidador2@gmail.com',
    role: 'caregiver',
    status: 'inactive',
  },
  {
    id: '5',
    fullName: 'CuidadorName3',
    email: 'cuidador3@gmail.com',
    role: 'caregiver',
    status: 'pending',
  },
]
