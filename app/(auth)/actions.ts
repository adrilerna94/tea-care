'use server'

import { redirect } from 'next/navigation'
import type { LoginFormValues, RegisterFormValues } from '@/schema'
import type { FieldError } from '@/hooks/use-form'
import type { AuthLoginResponse, AuthRole } from '@/auth/types'
import { mapBackendError } from '@/auth/backend-errors'
import { forwardSetCookiesFromResponse } from '@/server/bff/forward-set-cookie'
import { BFF_API } from '@/server/bff/api-paths'
import { getApiBase } from '@/server/bff/config'
import {
  clearAuthCookies,
  clearStaleAntiforgeryBeforeAuth,
} from '@/server/bff/upstream-cookies'
import { apiFetch } from '@/server/bff/api-client'
import { postLogoutToUpstream } from '@/server/bff/logout-upstream'
import { clearSession, setSessionFromAuthResponse } from '@/server/auth/session'

type ActionSuccess = { success: true }
type ActionFailure = {
  success: false
  globalError?: string
  fieldErrors?: FieldError[]
}
export type ActionResult = ActionSuccess | ActionFailure

async function fetchAndForwardCsrf(): Promise<void> {
  const csrfRes = await apiFetch(BFF_API.csrfToken, {
    method: 'GET',
    skipAuthRedirect: true,
  })
  if (csrfRes.ok) {
    await forwardSetCookiesFromResponse(csrfRes)
  }
}

function redirectByRole(role: AuthRole | undefined): never {
  if (role === 'carer') redirect('/sos')
  if (role === 'therapist') redirect('/carers')
  if (role === 'admin') redirect('/admin/users')
  redirect('/access-denied')
}

/**
 * Tras 200 de login/register: reenvía cookies del API, sesión BFF, GET csrf-token (204 + Set-Cookie).
 * Devuelve los datos de auth para que el llamador decida la redirección por rol.
 */
async function completeSignInAfterUpstreamAuth(
  authRes: Response,
): Promise<AuthLoginResponse> {
  await forwardSetCookiesFromResponse(authRes)

  const authData: AuthLoginResponse = await authRes.json().catch(() => ({}))
  if (authData?.role != null && authData?.id != null) {
    await setSessionFromAuthResponse(authData)
  }

  await fetchAndForwardCsrf()

  return authData
}

export async function loginAction(data: LoginFormValues): Promise<ActionResult> {
  await clearStaleAntiforgeryBeforeAuth()

  let authRes: Response
  try {
    authRes = await fetch(`${getApiBase()}${BFF_API.login}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: data.email, password: data.password }),
    })
  } catch {
    return { success: false, globalError: 'Error de conexión con el servidor' }
  }

  if (!authRes.ok) {
    const body = await authRes.json().catch(() => ({}))
    return { success: false, ...mapBackendError(body, true) }
  }

  const authData = await completeSignInAfterUpstreamAuth(authRes)
  redirectByRole(authData?.role)
}

function toRegisterDto(data: RegisterFormValues) {
  return {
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
}

export async function registerAction(data: RegisterFormValues): Promise<ActionResult> {
  await clearStaleAntiforgeryBeforeAuth()

  let authRes: Response
  try {
    authRes = await fetch(`${getApiBase()}${BFF_API.register}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(toRegisterDto(data)),
    })
  } catch {
    return { success: false, globalError: 'Error de conexión con el servidor' }
  }

  if (!authRes.ok) {
    const body = await authRes.json().catch(() => ({}))
    return { success: false, ...mapBackendError(body) }
  }

  const authData = await completeSignInAfterUpstreamAuth(authRes)
  redirectByRole(authData?.role)
}

export async function logoutAction(): Promise<void> {
  let res: Response | undefined
  try {
    res = await postLogoutToUpstream()
  } catch {
    // red de API caída: igual limpiamos sesión BFF
  }

  if (res?.ok) {
    await forwardSetCookiesFromResponse(res)
  }

  await clearAuthCookies()
  await clearSession()

  redirect('/login')
}
