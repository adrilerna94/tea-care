'use server'

import { revalidatePath } from 'next/cache'
import type { ActionResult } from '@/auth/types'
import { mockRoles } from './constants'
import type { CreateRoleFormValues } from './schemas/create-role-schema'
import type { Role } from './types'
import { getRoleById } from './data'

const ADMIN_ROLES_PATH = '/admin/roles'
const ROLE_NAME_TAKEN = 'Ya existe un rol con este nombre'

export async function loadRoleForEdit(id: string): Promise<Role | null> {
  return getRoleById(id)
}

export async function checkRoleByName(
  name: string,
  excludeRoleId?: string,
): Promise<{ available: true } | { available: false; message: string }> {
  const trimmed = name.trim().toLowerCase()
  if (!trimmed) return { available: true }

  const taken = mockRoles.some(
    (r) =>
      r.name.trim().toLowerCase() === trimmed &&
      (!excludeRoleId || r.role_id !== excludeRoleId),
  )

  if (taken) return { available: false, message: ROLE_NAME_TAKEN }
  return { available: true }
}

export async function createRole(data: CreateRoleFormValues): Promise<ActionResult> {
  const nameCheck = await checkRoleByName(data.name)
  if (!nameCheck.available) {
    return {
      success: false,
      fieldErrors: [{ field: 'name', message: nameCheck.message }],
    }
  }

  const newRole: Role = {
    role_id: crypto.randomUUID(),
    name: data.name.trim(),
    description: data.description.trim(),
    usersCount: 0,
    isActive: data.isActive,
    updatedAt: new Date().toISOString(),
  }

  mockRoles.push(newRole)
  revalidatePath(ADMIN_ROLES_PATH)
  return { success: true }
}

export async function updateRole(
  roleId: string,
  data: CreateRoleFormValues,
): Promise<ActionResult> {
  const idx = mockRoles.findIndex((r) => r.role_id === roleId)
  if (idx === -1) {
    return { success: false, globalError: 'Rol no encontrado' }
  }

  const nameCheck = await checkRoleByName(data.name, roleId)
  if (!nameCheck.available) {
    return {
      success: false,
      fieldErrors: [{ field: 'name', message: nameCheck.message }],
    }
  }

  mockRoles[idx] = {
    ...mockRoles[idx],
    name: data.name.trim(),
    description: data.description.trim(),
    isActive: data.isActive,
    updatedAt: new Date().toISOString(),
  }

  revalidatePath(ADMIN_ROLES_PATH)
  return { success: true }
}

export async function deleteRoleById(id: string): Promise<ActionResult> {
  const idx = mockRoles.findIndex((r) => r.role_id === id)
  if (idx === -1) {
    return { success: false, globalError: 'Rol no encontrado' }
  }

  mockRoles.splice(idx, 1)
  revalidatePath(ADMIN_ROLES_PATH)
  return { success: true }
}
