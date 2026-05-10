import type { TherapistCarerRelationship } from '@/types/api'

// mock api AND DATA

const ADMIN_UUID = 'admin-001'
const THERAPIST_UUID_001 = 'therapist-001'
const THERAPIST_UUID_003 = 'therapist-003'

export const relationships: TherapistCarerRelationship[] = [
  {
    relationshipId: 'rel-001',
    therapistId: 'therapist-001',
    carerId: 'carer-001',
    assignedBy: ADMIN_UUID,
    createdAt: '2026-01-10T09:00:00.000Z',
    isActive: true,
  },
  {
    relationshipId: 'rel-002',
    therapistId: 'therapist-001',
    carerId: 'carer-002',
    assignedBy: ADMIN_UUID,
    createdAt: '2026-01-11T09:00:00.000Z',
    isActive: true,
  },
  {
    relationshipId: 'rel-003',
    therapistId: 'therapist-001',
    carerId: 'carer-003',
    assignedBy: THERAPIST_UUID_001,
    createdAt: '2026-01-12T09:00:00.000Z',
    isActive: true,
  },
  {
    relationshipId: 'rel-004',
    therapistId: 'therapist-002',
    carerId: 'carer-002',
    assignedBy: ADMIN_UUID,
    createdAt: '2026-01-13T09:00:00.000Z',
    isActive: true,
  },
  {
    relationshipId: 'rel-005',
    therapistId: 'therapist-002',
    carerId: 'carer-004',
    assignedBy: null,
    createdAt: '2026-01-14T09:00:00.000Z',
    isActive: true,
  },
  {
    relationshipId: 'rel-006',
    therapistId: 'therapist-003',
    carerId: 'carer-003',
    assignedBy: ADMIN_UUID,
    createdAt: '2026-01-15T09:00:00.000Z',
    isActive: true,
  },
  {
    relationshipId: 'rel-007',
    therapistId: 'therapist-003',
    carerId: 'carer-004',
    assignedBy: THERAPIST_UUID_003,
    createdAt: '2026-01-16T09:00:00.000Z',
    isActive: false,
  },
  {
    relationshipId: 'rel-008',
    therapistId: 'therapist-003',
    carerId: 'carer-005',
    assignedBy: ADMIN_UUID,
    createdAt: '2026-01-17T09:00:00.000Z',
    isActive: true,
  },
]
