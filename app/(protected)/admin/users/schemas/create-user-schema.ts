import { z } from 'zod'

const E164_REGEX = /^\+?[1-9]\d{1,14}$/

export type FormRole = 'admin' | 'therapist' | 'caregiver'

/**
 * Debe coincidir **exactamente** con `Role.Name` en BD (el API hace `Name == request.Role`).
 */
export const FORM_ROLE_TO_API_NAME: Record<FormRole, string> = {
  admin: 'admin',
  therapist: 'therapist',
  caregiver: 'carer',
}

/** Valores del formulario de alta de usuario (validación alineada con CreateUserValidator). */
export const createUserFormSchema = z.object({
  email: z.string().min(1, 'El correo es obligatorio').email('Introduce un email válido'),
  userName: z
    .string()
    .min(1, 'El nombre de usuario es obligatorio')
    .max(50, 'El nombre de usuario no puede superar 50 caracteres'),
  password: z
    .string()
    .optional()
    .refine((val) => !val || val.length >= 8, 'Mínimo 8 caracteres'),
  isActive: z.boolean().optional(),
  role: z.enum(['admin', 'therapist', 'caregiver']),
  firstName: z.string().min(1, 'El nombre es obligatorio'),
  lastName: z.string().min(1, 'Los apellidos son obligatorios'),
  phone: z
    .string()
    .optional()
    .refine((val) => !val || E164_REGEX.test(val.trim()), {
      message: 'Usa formato internacional (ej. +34600111222)',
    }),
  address: z.string().optional(),
  postalCode: z.string().optional(),
  city: z.string().optional(),
  municipality: z.string().optional(),
  province: z.string().optional(),
})

export type CreateUserFormValues = z.infer<typeof createUserFormSchema>

/**
 * Edición: el backend (`UpdateUser`) exige `Password` no vacío y re-hashea siempre.
 * Misma validación que el alta.
 */
export const editUserFormSchema = createUserFormSchema

export type EditUserFormValues = CreateUserFormValues

/** Convierte `Role.Name` del API al valor del select del formulario. */
export function apiRoleNameToFormRole(apiName: string): FormRole {
  const n = apiName.trim().toLowerCase()
  const pairs = Object.entries(FORM_ROLE_TO_API_NAME) as [FormRole, string][]
  const hit = pairs.find(([, v]) => v.toLowerCase() === n)
  if (hit) return hit[0]
  if (n.includes('admin')) return 'admin'
  if (n.includes('therap') || n === 'therapist') return 'therapist'
  if (n.includes('cuid') || n.includes('carer') || n === 'carer') return 'caregiver'
  return 'caregiver'
}
