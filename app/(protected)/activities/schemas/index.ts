import { z } from 'zod'

export const registerLogSchema = z.object({
  status: z.enum(['completed', 'with_help', 'not_completed'], {
    error: 'El estado es obligatorio',
  }),
  notes: z.string().max(500, 'Máximo 500 caracteres').optional(),
  date: z.string().min(1, 'La fecha es obligatoria'),
})
export type RegisterLogSchema = z.infer<typeof registerLogSchema>
