import type { FieldError } from '@/hooks/use-form'
import type { ActionFailure } from '@/auth/types'

const ERROR_MESSAGES: Record<string, string> = {
  EMAIL_REQUIRED: 'El correo es obligatorio',
  INVALID_EMAIL_FORMAT: 'El formato del correo no es válido',
  PASSWORD_TOO_SHORT: 'La contraseña debe tener al menos 8 caracteres',
  PASSWORD_REQUIRED: 'La contraseña es obligatoria',
  USER_ALREADY_EXISTS: 'Ya existe una cuenta con este correo o nombre de usuario',
  INVALID_CREDENTIALS: 'Credenciales incorrectas',
  INVALID_CREDENIALS: 'Credenciales incorrectas',
  PHONE_INVALID_FORMAT: 'El formato del teléfono no es válido',
  INVALID_PHONE_FORMAT: 'El formato del teléfono no es válido',
  USERNAME_REQUIRED: 'El nombre de usuario es obligatorio',
  FIRSTNAME_REQUIRED: 'El nombre es obligatorio',
  LASTNAME_REQUIRED: 'El apellido es obligatorio',
  ROLE_REQUIRED: 'El rol es obligatorio',
  EMAIL_ALREADY_EXISTS: 'Ya existe un usuario con este correo',
  ROLE_NOT_FOUND: 'El rol indicado no existe en el sistema',
  ROLE_ALREADY_EXISTS: 'Ya existe un rol con este nombre',
  USER_NAME_REQUIRED: 'El nombre de usuario es obligatorio',
  USER_NAME_TOO_LONG: 'El nombre de usuario no puede superar 50 caracteres',
}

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
  ROLE_NOT_FOUND: 'role',
  ROLE_ALREADY_EXISTS: 'name',
  EMAIL_ALREADY_EXISTS: 'email',
  USER_NAME_REQUIRED: 'userName',
  USER_NAME_TOO_LONG: 'userName',
}

type BackendError = {
  statusCode?: number
  message?: string
  errorCode?: string
  errors?: string[]
}

/** PascalCase / variantes del API .NET → claves UPPER_SNAKE del mapa. */
const ERROR_CODE_ALIASES: Record<string, string> = {
  RoleNotFound: 'ROLE_NOT_FOUND',
  RoleAlreadyExists: 'ROLE_ALREADY_EXISTS',
  EmailAlreadyExists: 'EMAIL_ALREADY_EXISTS',
}

function resolveErrorCode(raw: string): string {
  if (!raw) return ''
  if (ERROR_MESSAGES[raw] !== undefined || ERROR_FIELD_MAP[raw]) return raw
  const alias = ERROR_CODE_ALIASES[raw]
  if (alias) return alias
  return raw
}

export function mapBackendError(
  body: BackendError,
  forceGlobal = false,
): Pick<ActionFailure, 'globalError' | 'fieldErrors'> {
  const code = resolveErrorCode(body.errorCode ?? '')
  const message = ERROR_MESSAGES[code] ?? body.message ?? 'Error inesperado'

  if (forceGlobal || !ERROR_FIELD_MAP[code]) {
    return { globalError: message }
  }

  return {
    fieldErrors: [{ field: ERROR_FIELD_MAP[code], message } satisfies FieldError],
  }
}
