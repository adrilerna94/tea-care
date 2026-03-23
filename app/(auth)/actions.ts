'use server'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import type { LoginFormValues, RegisterFormValues } from '@/schema'
import type { FieldError } from '@/hooks/use-form'
import type { AuthResponse } from '@/auth/types'

// Allow self-signed certs in development (backend runs on https://localhost)
if (process.env.NODE_ENV === 'development') {
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0'
}

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? ''

// ---------------------------------------------------------------------------
// Auxiliary role cookie
// ---------------------------------------------------------------------------

const ROLE_COOKIE = 'auth_role'
const ROLE_COOKIE_MAX_AGE = 60 * 60 * 24 // 1 day in seconds

/**
 * Stores the user's role in a lightweight auxiliary cookie.
 *
 * The real authentication is handled by the backend's HttpOnly JWT cookie.
 * This cookie exists only to restore role-based UI/rendering server-side
 * (e.g. sidebar links) without requiring a /me endpoint on every request.
 * It is a transitional solution — replace once a /me endpoint is available.
 */
async function setRoleCookie(role: string) {
  const cookieStore = await cookies()
  cookieStore.set(ROLE_COOKIE, role, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: ROLE_COOKIE_MAX_AGE,
  })
}

// ---------------------------------------------------------------------------
// Action result types
// ---------------------------------------------------------------------------

type ActionSuccess = { success: true }
type ActionFailure = {
  success: false
  globalError?: string
  fieldErrors?: FieldError[]
}
export type ActionResult = ActionSuccess | ActionFailure

// ---------------------------------------------------------------------------
// Error code → Spanish message map
// ---------------------------------------------------------------------------

const ERROR_MESSAGES: Record<string, string> = {
  EMAIL_REQUIRED: 'El correo es obligatorio',
  INVALID_EMAIL_FORMAT: 'El formato del correo no es válido',
  PASSWORD_TOO_SHORT: 'La contraseña debe tener al menos 8 caracteres',
  PASSWORD_REQUIRED: 'La contraseña es obligatoria',
  USER_ALREADY_EXISTS: 'Ya existe una cuenta con este correo o nombre de usuario',
  INVALID_CREDENTIALS: 'Credenciales incorrectas',
  INVALID_CREDENCIALS: 'Credenciales incorrectas',
  PHONE_INVALID_FORMAT: 'El formato del teléfono no es válido',
  INVALID_PHONE_FORMAT: 'El formato del teléfono no es válido',
  USERNAME_REQUIRED: 'El nombre de usuario es obligatorio',
  FIRSTNAME_REQUIRED: 'El nombre es obligatorio',
  LASTNAME_REQUIRED: 'El apellido es obligatorio',
  ROLE_REQUIRED: 'El rol es obligatorio',
}

// errorCode → form field name
const ERROR_FIELD_MAP: Record<string, string> = {
  EMAIL_REQUIRED: 'email',
  INVALID_EMAIL_FORMAT: 'email',
  PASSWORD_TOO_SHORT: 'password',
  PASSWORD_REQUIRED: 'password',
  PHONE_INVALID_FORMAT: 'phone',
  INVALID_PHONE_FORMAT: 'phone',
  USERNAME_REQUIRED: 'userName',
  FIRSTNAME_REQUIRED: 'firstName',
  LASTNAME_REQUIRED: 'lastName',
  ROLE_REQUIRED: 'role',
}

type BackendError = {
  statusCode?: number
  message?: string
  errorCode?: string
  errors?: string[]
}

function mapBackendError(
  body: BackendError,
  forceGlobal = false,
): Pick<ActionFailure, 'globalError' | 'fieldErrors'> {
  const code = body.errorCode ?? ''
  const message = ERROR_MESSAGES[code] ?? body.message ?? 'Error inesperado'

  if (forceGlobal || !ERROR_FIELD_MAP[code]) {
    return { globalError: message }
  }

  return {
    fieldErrors: [{ field: ERROR_FIELD_MAP[code], message }],
  }
}

// ---------------------------------------------------------------------------
// Cookie forwarding helper
// ---------------------------------------------------------------------------

async function forwardSetCookies(response: Response) {
  const cookieStore = await cookies()
  const rawHeader = response.headers.get('set-cookie')
  if (!rawHeader) return

  // Multiple Set-Cookie headers come joined; split by ", " only before known cookie patterns
  const parts = rawHeader.split(/,(?=\s*\w+=)/)
  for (const part of parts) {
    const trimmed = part.trim()
    const [nameValue, ...attributes] = trimmed.split(';').map((s) => s.trim())
    const eqIdx = nameValue.indexOf('=')
    if (eqIdx === -1) continue
    const name = nameValue.slice(0, eqIdx)
    const value = nameValue.slice(eqIdx + 1)

    const opts: Parameters<typeof cookieStore.set>[2] = {}
    for (const attr of attributes) {
      const lower = attr.toLowerCase()
      if (lower === 'httponly') opts.httpOnly = true
      else if (lower === 'secure') opts.secure = true
      else if (lower === 'samesite=lax') opts.sameSite = 'lax'
      else if (lower === 'samesite=strict') opts.sameSite = 'strict'
      else if (lower === 'samesite=none') opts.sameSite = 'none'
      else if (lower.startsWith('path=')) opts.path = attr.slice(5)
      else if (lower.startsWith('max-age=')) opts.maxAge = parseInt(attr.slice(8), 10)
    }

    cookieStore.set(name, value, opts)
  }
}

// ---------------------------------------------------------------------------
// CSRF token fetch + cookie forward
// ---------------------------------------------------------------------------

async function fetchAndForwardCsrf(sessionCookie: string) {
  const csrfRes = await fetch(`${API_BASE}/auth/csrf-token`, {
    method: 'GET',
    headers: { Cookie: sessionCookie },
    credentials: 'include',
  })
  if (csrfRes.ok) {
    await forwardSetCookies(csrfRes)
  }
}

// ---------------------------------------------------------------------------
// loginAction
// ---------------------------------------------------------------------------

export async function loginAction(data: LoginFormValues): Promise<ActionResult> {
  let authRes: Response
  try {
    authRes = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
      credentials: 'include',
    })
  } catch {
    return { success: false, globalError: 'Error de conexión con el servidor' }
  }

  if (!authRes.ok) {
    const body: BackendError = await authRes.json().catch(() => ({}))
    return { success: false, ...mapBackendError(body, true) }
  }

  await forwardSetCookies(authRes)

  const authData: AuthResponse = await authRes.json().catch(() => ({}))
  if (authData?.role) {
    await setRoleCookie(authData.role)
  }

  const sessionCookie = authRes.headers.get('set-cookie') ?? ''
  await fetchAndForwardCsrf(sessionCookie)

  redirect('/dashboard')
}

// ---------------------------------------------------------------------------
// registerAction
// ---------------------------------------------------------------------------

export async function registerAction(data: RegisterFormValues): Promise<ActionResult> {
  const dto = {
    Email: data.email,
    Password: data.password,
    UserName: data.userName,
    Role: data.role,
    FirstName: data.firstName,
    LastName: data.lastName,
    Address: data.address,
    PostalCode: data.postalCode,
    City: data.city,
    Municipality: data.municipality,
    Province: data.province,
    Phone: data.phone,
  }

  let authRes: Response
  try {
    authRes = await fetch(`${API_BASE}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dto),
      credentials: 'include',
    })
  } catch {
    return { success: false, globalError: 'Error de conexión con el servidor' }
  }

  if (!authRes.ok) {
    const body: BackendError = await authRes.json().catch(() => ({}))
    return { success: false, ...mapBackendError(body) }
  }

  await forwardSetCookies(authRes)

  const authData: AuthResponse = await authRes.json().catch(() => ({}))
  if (authData?.role) {
    await setRoleCookie(authData.role)
  }

  const sessionCookie = authRes.headers.get('set-cookie') ?? ''
  await fetchAndForwardCsrf(sessionCookie)

  redirect('/dashboard')
}

// ---------------------------------------------------------------------------
// logoutAction
// ---------------------------------------------------------------------------

export async function logoutAction(): Promise<void> {
  const cookieStore = await cookies()

  // Forward all cookies so the backend can authenticate the request
  // and validate the CSRF token (XSRF-TOKEN header expected by ASP.NET Core)
  const csrfToken = cookieStore.get('XSRF-TOKEN')?.value ?? ''
  const allCookies = cookieStore
    .getAll()
    .map((c) => `${c.name}=${c.value}`)
    .join('; ')

  try {
    await fetch(`${API_BASE}/auth/logout`, {
      method: 'POST',
      headers: {
        Cookie: allCookies,
        'X-XSRF-TOKEN': csrfToken,
      },
    })
  } catch {
    // If the backend call fails, we still clear local state and redirect.
    // The backend JWT cookie will eventually expire on its own.
  }

  cookieStore.delete(ROLE_COOKIE)
  redirect('/login')
}
