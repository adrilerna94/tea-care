'use server'

import { revalidatePath } from 'next/cache'
import { apiFetch } from '@/server/bff/api-client'
import { mapBackendError } from '@/auth/backend-errors'
import type { ActionResult } from '@/auth/types'
import type { CreateRoleFormValues } from './schemas/create-role-schema'
import { getRoles } from './data'
import type { Role, RoleAdminResponse } from './types'
import { mapRoleAdminResponseToRole } from './mappers'

// Definida aquí y no en data.ts porque los Client Components no pueden importar
// módulos 'server-only'. Al vivir en un archivo 'use server', Next.js la expone
// como server action callable desde el cliente. Re-exportar con `export { x } from`
// no está permitido en archivos 'use server' — solo se aceptan `async function`.
export async function getRoleById(roleId: string): Promise<Role | null> {
  const res = await apiFetch(`/roles/${encodeURIComponent(roleId)}`, {
    method: 'GET',
    redirectOnForbidden: true,
  })
  if (!res.ok) return null
  const data = (await res.json()) as RoleAdminResponse
  return mapRoleAdminResponseToRole(data)
}

const ADMIN_ROLES_PATH = '/admin/roles'
const ROLE_NAME_TAKEN = 'Ya existe un rol con este nombre'

export async function checkRoleByName(
  name: string,
  excludeRoleId?: string,
): Promise<{ available: true } | { available: false; message: string }> {
  const trimmed = name.trim().toLowerCase()
  if (!trimmed) return { available: true }

  const roles = await getRoles()
  const taken = roles.some(
    (r) =>
      r.name.trim().toLowerCase() === trimmed &&
      (!excludeRoleId || r.role_id !== excludeRoleId),
  )
  if (taken) return { available: false, message: ROLE_NAME_TAKEN }
  return { available: true }
}

export async function createRole(data: CreateRoleFormValues): Promise<ActionResult> {
  let res: Response
  try {
    res = await apiFetch('/roles', {
      method: 'POST',
      body: JSON.stringify({
        name: data.name.trim(),
        description: data.description.trim(),
      }),
      redirectOnForbidden: true,
    })
  } catch {
    return { success: false, globalError: 'Error de conexión con el servidor' }
  }
  if (res.ok) {
    revalidatePath(ADMIN_ROLES_PATH)
    return { success: true }
  }
  const body = await res.json().catch(() => ({}))
  return { success: false, ...mapBackendError(body) }
}

export async function updateRole(
  roleId: string,
  data: CreateRoleFormValues,
): Promise<ActionResult> {
  let res: Response
  try {
    res = await apiFetch(`/roles/${encodeURIComponent(roleId)}`, {
      method: 'PUT',
      body: JSON.stringify({
        name: data.name.trim(),
        description: data.description.trim(),
      }),
      redirectOnForbidden: true,
    })
  } catch {
    return { success: false, globalError: 'Error de conexión con el servidor' }
  }
  if (res.ok) {
    revalidatePath(ADMIN_ROLES_PATH)
    return { success: true }
  }
  const body = await res.json().catch(() => ({}))
  return { success: false, ...mapBackendError(body) }
}

export async function deleteRoleById(id: string): Promise<ActionResult> {
  let res: Response
  try {
    res = await apiFetch(`/roles/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      redirectOnForbidden: true,
    })
  } catch {
    return { success: false, globalError: 'Error de conexión con el servidor' }
  }
  if (res.ok) {
    revalidatePath(ADMIN_ROLES_PATH)
    return { success: true }
  }
  const body = await res.json().catch(() => ({}))
  return { success: false, ...mapBackendError(body) }
}
