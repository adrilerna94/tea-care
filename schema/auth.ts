import { z } from 'zod'

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'El correo es obligatorio')
    .email('El formato del correo no es válido'),
  password: z.string().min(1, 'La contraseña es obligatoria'),
})

export type LoginFormValues = z.infer<typeof loginSchema>

const E164_REGEX = /^\+?[1-9]\d{1,14}$/

export const registerSchema = z.object({
  email: z
    .string()
    .min(1, 'El correo es obligatorio')
    .email('El formato del correo no es válido'),
  password: z.string().min(8, 'La contraseña debe tener al menos 8 caracteres'),
  userName: z
    .string()
    .min(1, 'El nombre de usuario es obligatorio')
    .max(50, 'El nombre de usuario no puede superar 50 caracteres'),
  role: z.enum(['carer', 'therapist'], 'El rol es obligatorio'),
  firstName: z.string().min(1, 'El nombre es obligatorio'),
  lastName: z.string().min(1, 'El apellido es obligatorio'),
  address: z.string().optional(),
  postalCode: z.string().optional(),
  city: z.string().optional(),
  municipality: z.string().optional(),
  province: z.string().optional(),
  phone: z
    .string()
    .optional()
    .refine((val) => !val || E164_REGEX.test(val), {
      message: 'El formato del teléfono no es válido',
    }),
})

export type RegisterFormValues = z.infer<typeof registerSchema>
