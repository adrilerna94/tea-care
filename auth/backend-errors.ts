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
  USER_NAME_REQUIRED: 'El nombre de usuario es obligatorio',
  USER_NAME_TOO_LONG: 'El nombre de usuario no puede superar 50 caracteres',
  CATEGORY_ALREADY_EXISTS: 'Ya existe una categoría con este nombre',
  CATEGORY_NAME_TOO_LONG: 'El nombre de la categoría no puede superar 50 caracteres',
  CATEGORY_REQUIRED: 'La categoría es obligatoria',
  ACTIVITY_TITLE_REQUIRED: 'El título de la actividad es obligatorio',
  ACTIVITY_TITLE_TOO_LONG: 'El título no puede superar 50 caracteres',
  ACTIVITY_ESTIMATED_MINUTES_INVALID: 'La duración estimada debe ser un número positivo',
  ACTIVITY_ALREADY_EXISTS: 'Ya existe una actividad con este título',
  ROLE_ALREADY_EXISTS: 'Ya existe un rol con este nombre',
  ROLE_NAME_REQUIRED: 'El nombre del rol es obligatorio',
  ROLE_NAME_TOO_LONG: 'El nombre del rol no puede superar 50 caracteres',
  ROLE_DESCRIPTION_REQUIRED: 'La descripción del rol es obligatoria',
  ROLE_DESCRIPTION_TOO_SHORT: 'La descripción debe tener al menos 20 caracteres',
  THERAPIST_NOT_CREATOR_OF_ACTIVITY:
    'El terapeuta no es el creador de la actividad y no puede asignarla.',
  THERAPIST_WITHOUT_ACTIVE_RELATIONSHIP:
    'El terapeuta no tiene una relación activa con el cuidador especificado.',
  UNAUTHORIZED_TO_ASSIGN_ACTIVITY:
    'No tiene permisos para asignar esta actividad al usuario especificado.',
  USER_ACTIVITY_ALREADY_ASSIGNED:
    'La actividad ya está asignada al usuario especificado.',
  USER_ACTIVITY_NOT_FOUND: 'No se ha encontrado la asignación de actividad especificada.',
  RELATIONSHIP_ALREADY_EXISTS: 'La relación entre el terapeuta y el cuidador ya existe.',
  RELATIONSHIP_NOT_FOUND: 'No se ha encontrado la relación especificada.',
  CARER_NOT_FOUND: 'No se ha encontrado el cuidador especificado.',
  CARER_ALREADY_EXISTS: 'Ya existe un cuidador con los mismos datos.',
  CARER_INACTIVE: 'El cuidador está inactivo. Contacte con el administrador.',
  CARER_INVALID_ROLE: 'El usuario especificado no tiene el rol de cuidador.',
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
  EMAIL_ALREADY_EXISTS: 'email',
  USER_NAME_REQUIRED: 'userName',
  USER_NAME_TOO_LONG: 'userName',
  CATEGORY_ALREADY_EXISTS: 'name',
  CATEGORY_NAME_TOO_LONG: 'name',
  ACTIVITY_TITLE_REQUIRED: 'title',
  ACTIVITY_TITLE_TOO_LONG: 'title',
  CATEGORY_REQUIRED: 'categoryId',
  ACTIVITY_ESTIMATED_MINUTES_INVALID: 'estimatedMinutes',
  ACTIVITY_ALREADY_EXISTS: 'title',
  ROLE_ALREADY_EXISTS: 'name',
  ROLE_NAME_REQUIRED: 'name',
  ROLE_NAME_TOO_LONG: 'name',
  ROLE_DESCRIPTION_REQUIRED: 'description',
  ROLE_DESCRIPTION_TOO_SHORT: 'description',
  CARER_NOT_FOUND: 'email',
  CARER_INACTIVE: 'email',
  CARER_INVALID_ROLE: 'email',
  // ACTIVITY_NOT_FOUND / ACTIVITY_REQUIRED / ROLE_NOT_FOUND / ROLE_REQUIRED → no form field; fall through to globalError
  // CARER_ALREADY_EXISTS → no form field; falls through to globalError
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
  EmailAlreadyExists: 'EMAIL_ALREADY_EXISTS',
  CategoryAlreadyExists: 'CATEGORY_ALREADY_EXISTS',
  CategoryNameTooLong: 'CATEGORY_NAME_TOO_LONG',
  ActivityTitleRequired: 'ACTIVITY_TITLE_REQUIRED',
  ActivityTitleTooLong: 'ACTIVITY_TITLE_TOO_LONG',
  CategoryRequired: 'CATEGORY_REQUIRED',
  ActivityEstimatedMinutesInvalid: 'ACTIVITY_ESTIMATED_MINUTES_INVALID',
  ActivityAlreadyExists: 'ACTIVITY_ALREADY_EXISTS',
  ActivityNotFound: 'ACTIVITY_NOT_FOUND',
  ActivityRequired: 'ACTIVITY_REQUIRED',
  RoleAlreadyExists: 'ROLE_ALREADY_EXISTS',
  RoleNameRequired: 'ROLE_NAME_REQUIRED',
  RoleNameTooLong: 'ROLE_NAME_TOO_LONG',
  RoleDescriptionRequired: 'ROLE_DESCRIPTION_REQUIRED',
  RoleDescriptionTooShort: 'ROLE_DESCRIPTION_TOO_SHORT',
  TherapistNotCreatorOfActivity: 'THERAPIST_NOT_CREATOR_OF_ACTIVITY',
  TherapistWithoutActiveRelationship: 'THERAPIST_WITHOUT_ACTIVE_RELATIONSHIP',
  UnauthorizedToAssignActivity: 'UNAUTHORIZED_TO_ASSIGN_ACTIVITY',
  UserActivityAlreadyAssigned: 'USER_ACTIVITY_ALREADY_ASSIGNED',
  UserActivityNotFound: 'USER_ACTIVITY_NOT_FOUND',
  RelationshipAlreadyExists: 'RELATIONSHIP_ALREADY_EXISTS',
  RelationshipNotFound: 'RELATIONSHIP_NOT_FOUND',
  CarerNotFound: 'CARER_NOT_FOUND',
  CarerAlreadyExists: 'CARER_ALREADY_EXISTS',
  CarerInactive: 'CARER_INACTIVE',
  CarerInvalidRole: 'CARER_INVALID_ROLE',
}

function resolveErrorCode(raw: string): string {
  if (!raw) return ''
  if (ERROR_MESSAGES[raw] !== undefined || ERROR_FIELD_MAP[raw]) return raw
  const alias = ERROR_CODE_ALIASES[raw]
  if (alias) return alias
  const upper = raw.toUpperCase()
  if (ERROR_MESSAGES[upper] !== undefined || ERROR_FIELD_MAP[upper]) return upper
  return raw
}

export function mapBackendError(
  body: BackendError,
  forceGlobal = false,
): Pick<ActionFailure, 'globalError' | 'fieldErrors'> {
  // Try errorCode first; if absent or unrecognised, try body.message as the code
  const rawCode = body.errorCode || body.message || ''
  const code = resolveErrorCode(rawCode)
  const message = ERROR_MESSAGES[code] ?? body.message ?? 'Error inesperado'

  if (forceGlobal || !ERROR_FIELD_MAP[code]) {
    return { globalError: message }
  }

  return {
    fieldErrors: [{ field: ERROR_FIELD_MAP[code], message } satisfies FieldError],
  }
}
