import { z } from 'zod'

export const searchCarerByEmailSchema = z.object({
  email: z
    .string()
    .min(1, 'El correo es obligatorio')
    .email('El formato del correo no es válido'),
})

export type SearchCarerByEmailSchema = z.infer<typeof searchCarerByEmailSchema>
