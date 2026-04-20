import type { Role } from './types'

export const mockRoles: Role[] = [
  {
    role_id: '00000000-0000-0000-0000-000000000001',
    name: 'Administrador',
    description:
      'Acceso total al sistema. Puede gestionar usuarios, roles y configuración.',
    usersCount: 2,
    isActive: true,
    updatedAt: '2026-04-15T10:00:00Z',
  },
  {
    role_id: '00000000-0000-0000-0000-000000000002',
    name: 'Terapeuta',
    description: 'Gestión de pacientes y sesiones de terapia.',
    usersCount: 5,
    isActive: true,
    updatedAt: '2026-04-10T08:30:00Z',
  },
  {
    role_id: '00000000-0000-0000-0000-000000000003',
    name: 'Cuidador',
    description: 'Seguimiento de actividades diarias y bienestar del paciente.',
    usersCount: 3,
    isActive: true,
    updatedAt: '2026-03-20T14:00:00Z',
  },
  {
    role_id: '00000000-0000-0000-0000-000000000004',
    name: 'Supervisor',
    description: 'Revisión y validación de informes y actividades.',
    usersCount: 1,
    isActive: false,
    updatedAt: '2026-02-01T09:00:00Z',
  },
  {
    role_id: '00000000-0000-0000-0000-000000000005',
    name: 'Invitado',
    description: 'Acceso de solo lectura. Sin capacidad de modificar datos.',
    usersCount: 0,
    isActive: false,
    updatedAt: '2026-01-10T11:00:00Z',
  },
]
