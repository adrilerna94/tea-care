import type { User } from './types'
import {
  apiRoleNameToFormRole,
  type CreateUserFormValues,
} from './schemas/create-user-schema'

/** Mapea un usuario del API a valores iniciales del formulario (alta/edición). */
export function userToFormValues(user: User): CreateUserFormValues {
  const ext = user.extended
  return {
    email: user.email,
    userName: user.userName,
    password: '',
    isActive: user.isActive,
    role: apiRoleNameToFormRole(user.role),
    firstName: ext?.firstName ?? '',
    lastName: ext?.lastName ?? '',
    phone: ext?.phone ?? '',
    address: ext?.address ?? '',
    postalCode: ext?.postalCode ?? '',
    city: ext?.city ?? '',
    municipality: ext?.municipality ?? '',
    province: ext?.province ?? '',
  }
}
