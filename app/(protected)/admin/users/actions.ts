'use server'

import { revalidatePath } from 'next/cache'
import { apiFetch } from '@/server/bff/api-client'
import { mapBackendError } from '@/auth/backend-errors'
import type { ActionResult } from '@/auth/types'
import {
  FORM_ROLE_TO_API_NAME,
  type CreateUserFormValues,
} from './schemas/create-user-schema'
import { getUserById } from './data'
import type { User } from './types'

const ADMIN_USERS_PATH = '/admin/users'

const EMAIL_ALREADY_REGISTERED = 'Ya existe un usuario con este correo'

function trimOpt(s: string | undefined) {
  const t = s?.trim()
  return t ? t : undefined
}

function toCreateUserBody(data: CreateUserFormValues) {
  const body: Record<string, unknown> = {
    email: data.email.trim(),
    userName: data.userName.trim(),
    password: data.password,
    role: FORM_ROLE_TO_API_NAME[data.role],
    firstName: data.firstName.trim(),
    lastName: data.lastName.trim(),
    isActive: data.isActive ?? true,
  }

  const phone = trimOpt(data.phone)
  if (phone) body.phone = phone
  const address = trimOpt(data.address)
  if (address) body.address = address
  const postalCode = trimOpt(data.postalCode)
  if (postalCode) body.postalCode = postalCode
  const city = trimOpt(data.city)
  if (city) body.city = city
  const municipality = trimOpt(data.municipality)
  if (municipality) body.municipality = municipality
  const province = trimOpt(data.province)
  if (province) body.province = province

  return body
}

function toUpdateUserBody(data: CreateUserFormValues) {
  const body = toCreateUserBody(data)
  if (!data.password) delete body.password
  return body
}

/** Detalle para edición (usa `getUserById` en servidor; no expone `data.ts` al cliente). */
export async function loadUserForEdit(id: string): Promise<User | null> {
  return getUserById(id)
}

/**
 * Crea un usuario vía API (.NET). Revalida la lista de admin.
 * Requiere sesión admin y cookie antiforgery (apiFetch en servidor).
 */
export async function createUser(data: CreateUserFormValues): Promise<ActionResult> {
  let res: Response
  try {
    res = await apiFetch('/user', {
      method: 'POST',
      body: JSON.stringify(toCreateUserBody(data)),
      redirectOnForbidden: true,
    })
  } catch {
    return { success: false, globalError: 'Error de conexión con el servidor' }
  }

  if (res.ok) {
    revalidatePath(ADMIN_USERS_PATH)
    return { success: true }
  }

  const body = await res.json().catch(() => ({}))
  return { success: false, ...mapBackendError(body) }
}

export async function updateUser(
  userId: string,
  data: CreateUserFormValues,
): Promise<ActionResult> {
  const path = `/user/updateUser?id=${encodeURIComponent(userId)}`
  let res: Response
  try {
    res = await apiFetch(path, {
      method: 'PUT',
      body: JSON.stringify(toUpdateUserBody(data)),
      redirectOnForbidden: true,
    })
  } catch {
    return { success: false, globalError: 'Error de conexión con el servidor' }
  }

  if (res.ok) {
    revalidatePath(ADMIN_USERS_PATH)
    return { success: true }
  }

  const body = await res.json().catch(() => ({}))
  return { success: false, ...mapBackendError(body) }
}

/** `DELETE /user/{id}` — 204 sin cuerpo. */
export async function deleteUserById(id: string): Promise<ActionResult> {
  let res: Response
  try {
    res = await apiFetch(`/user/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      redirectOnForbidden: true,
    })
  } catch {
    return { success: false, globalError: 'Error de conexión con el servidor' }
  }

  if (res.ok) {
    revalidatePath(ADMIN_USERS_PATH)
    return { success: true }
  }

  const body = await res.json().catch(() => ({}))
  return { success: false, ...mapBackendError(body) }
}

/**
 * Comprueba si el correo ya está en el listado admin (GET getUsers).
 * `excludeUserId`: en edición, ignora el propio usuario.
 */
export async function checkCreateUserEmailAvailable(
  email: string,
  excludeUserId?: string,
): Promise<{ available: true } | { available: false; message: string }> {
  const trimmed = email.trim().toLowerCase()
  if (!trimmed) {
    return { available: true }
  }

  const res = await apiFetch('/user/getUsers', {
    method: 'GET',
    redirectOnForbidden: true,
  })

  if (!res.ok) {
    return { available: true }
  }

  const users = (await res.json()) as User[]
  const taken = users.some(
    (u) =>
      u.email.trim().toLowerCase() === trimmed &&
      (!excludeUserId || u.id !== excludeUserId),
  )

  if (taken) {
    return { available: false, message: EMAIL_ALREADY_REGISTERED }
  }

  return { available: true }
}
